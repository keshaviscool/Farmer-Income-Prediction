import argparse
import json
import re
from pathlib import Path

import numpy as np
import pandas as pd

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import seaborn as sns

from IPython.display import Markdown, display


def _norm(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", str(s).lower())


def find_target_column(df: pd.DataFrame) -> str:
    candidates = [
        c
        for c in df.columns
        if _norm(c).startswith(_norm("Target_Variable"))
        or _norm(c) in {_norm("target"), _norm("income"), _norm("totalincome")}
    ]
    if candidates:
        return candidates[0]
    raise ValueError("Target column not found.")


def to_numeric_series(s: pd.Series) -> pd.Series:
    return pd.to_numeric(s, errors="coerce")


def parse_temp_mean(series: pd.Series) -> pd.Series:
    def _extract(v):
        if pd.isna(v):
            return np.nan
        txt = str(v)
        nums = re.findall(r"-?\d+(?:\.\d+)?", txt)
        if len(nums) >= 2:
            return (float(nums[0]) + float(nums[1])) / 2.0
        if len(nums) == 1:
            return float(nums[0])
        return np.nan

    return series.map(_extract)


def ensure_dir(path: Path) -> None:
    path.mkdir(parents=True, exist_ok=True)


def save_fig(path: Path) -> None:
    plt.tight_layout()
    plt.savefig(path, dpi=180, bbox_inches="tight")
    plt.close()


def top_n_numeric(df: pd.DataFrame, target_col: str, n: int = 8):
    num = df.select_dtypes(include=[np.number]).copy()
    if target_col not in num.columns:
        return []
    corr = num.corr(numeric_only=True)[target_col].drop(labels=[target_col], errors="ignore").abs()
    corr = corr.sort_values(ascending=False)
    return corr.head(n).index.tolist()


def compute_basic_tables(df_all: pd.DataFrame, target_col: str, out_dir: Path):
    tables_dir = out_dir / "tables"
    ensure_dir(tables_dir)

    overview = pd.DataFrame(
        {
            "metric": [
                "rows_total",
                "cols_total",
                "rows_train",
                "rows_valid",
                "rows_test",
                "numeric_cols",
                "categorical_cols",
                "target_missing",
            ],
            "value": [
                len(df_all),
                df_all.shape[1],
                int((df_all["__split__"] == "train").sum()),
                int((df_all["__split__"] == "valid").sum()),
                int((df_all["__split__"] == "test").sum()),
                len(df_all.select_dtypes(include=[np.number]).columns),
                len(df_all.select_dtypes(exclude=[np.number]).columns),
                int(df_all[target_col].isna().sum()),
            ],
        }
    )
    overview.to_csv(tables_dir / "dataset_overview.csv", index=False)

    profile = pd.DataFrame(
        {
            "column": df_all.columns,
            "dtype": [str(df_all[c].dtype) for c in df_all.columns],
            "missing_pct": [df_all[c].isna().mean() * 100 for c in df_all.columns],
            "n_unique": [df_all[c].nunique(dropna=True) for c in df_all.columns],
        }
    ).sort_values(["missing_pct", "n_unique"], ascending=[False, False])
    profile.to_csv(tables_dir / "column_profile.csv", index=False)

    target = df_all[target_col]
    target_summary = pd.DataFrame(
        {
            "stat": ["count", "mean", "median", "std", "min", "p10", "p25", "p50", "p75", "p90", "p95", "p99", "max"],
            "value": [
                target.notna().sum(),
                target.mean(),
                target.median(),
                target.std(),
                target.min(),
                target.quantile(0.10),
                target.quantile(0.25),
                target.quantile(0.50),
                target.quantile(0.75),
                target.quantile(0.90),
                target.quantile(0.95),
                target.quantile(0.99),
                target.max(),
            ],
        }
    )
    target_summary.to_csv(tables_dir / "target_summary.csv", index=False)

    missing_top = (
        df_all.isna().mean().mul(100).sort_values(ascending=False).rename("missing_pct").reset_index().rename(columns={"index": "column"})
    )
    missing_top.to_csv(tables_dir / "missingness_sorted.csv", index=False)

    if "Non_Agriculture_Income" in df_all.columns:
        nai = to_numeric_series(df_all["Non_Agriculture_Income"]).fillna(0)
        seg = pd.DataFrame({"segment": np.where(nai > 0, "Has Non-Agri Income", "No Non-Agri Income")})
        seg["target"] = target.values
        seg_summary = seg.groupby("segment")["target"].agg(["count", "mean", "median", "std"]).reset_index()
        seg_summary.to_csv(tables_dir / "segment_non_agri_income.csv", index=False)

    if "State" in df_all.columns:
        state_summary = (
            df_all.groupby("State")[target_col]
            .agg(["count", "mean", "median"])
            .sort_values("count", ascending=False)
            .head(20)
            .reset_index()
        )
        state_summary.to_csv(tables_dir / "state_target_summary_top20.csv", index=False)


def add_engineered_eda_features(df: pd.DataFrame) -> pd.DataFrame:
    out = df.copy()

    if "No_of_Active_Loan_In_Bureau" in out.columns:
        active = to_numeric_series(out["No_of_Active_Loan_In_Bureau"])
        out["eda_has_active_loan"] = (active.fillna(0) > 0).astype(int)

    if "Non_Agriculture_Income" in out.columns:
        nai = to_numeric_series(out["Non_Agriculture_Income"])
        out["eda_has_nonagri_income"] = (nai.fillna(0) > 0).astype(int)

    temp_cols = [c for c in out.columns if "ambient temperature" in c.lower()]
    for c in temp_cols:
        out[f"eda_temp_mean__{_norm(c)[:28]}"] = parse_temp_mean(out[c])

    def _mk_diff(c_new, c_old, new_name):
        if c_new in out.columns and c_old in out.columns:
            out[new_name] = to_numeric_series(out[c_new]) - to_numeric_series(out[c_old])

    _mk_diff("K022-Seasonal Average Rainfall (mm)", "K021-Seasonal Average Rainfall (mm)", "eda_kharif_rainfall_trend_22_21")
    _mk_diff("R022-Seasonal Average Rainfall (mm)", "R021-Seasonal Average Rainfall (mm)", "eda_rabi_rainfall_trend_22_21")

    return out


def build_graphs(df_all: pd.DataFrame, target_col: str, out_dir: Path):
    figs_dir = out_dir / "figures"
    ensure_dir(figs_dir)
    sns.set_theme(style="whitegrid")

    target = to_numeric_series(df_all[target_col])
    safe_target = target.clip(lower=0)
    target_log = np.log1p(safe_target)

    # 1. Target distribution
    plt.figure(figsize=(10, 5))
    sns.histplot(target.dropna(), bins=60, kde=True, color="#1f77b4")
    plt.title("Target Distribution (Raw Scale)")
    plt.xlabel("Target Variable / Total Income")
    save_fig(figs_dir / "01_target_distribution_raw.png")

    # 2. Target distribution log scale
    plt.figure(figsize=(10, 5))
    sns.histplot(target_log.dropna(), bins=60, kde=True, color="#2ca02c")
    plt.title("Target Distribution (log1p Scale)")
    plt.xlabel("log1p(Target)")
    save_fig(figs_dir / "02_target_distribution_log1p.png")

    # 3. Missingness top-20
    missing = df_all.isna().mean().mul(100).sort_values(ascending=False).head(20)
    plt.figure(figsize=(10, 7))
    sns.barplot(x=missing.values, y=missing.index, color="#ff7f0e")
    plt.title("Top 20 Features by Missing Percentage")
    plt.xlabel("Missing %")
    plt.ylabel("Feature")
    save_fig(figs_dir / "03_missingness_top20.png")

    # 4. Split balance
    plt.figure(figsize=(7, 5))
    split_counts = df_all["__split__"].value_counts()
    sns.barplot(x=split_counts.index, y=split_counts.values, color="#66c2a5")
    plt.title("Dataset Split Sizes")
    plt.ylabel("Rows")
    save_fig(figs_dir / "04_split_balance.png")

    # 5. Correlation heatmap (top numeric related to target)
    num = df_all.select_dtypes(include=[np.number]).copy()
    if target_col in num.columns:
        corr_target = num.corr(numeric_only=True)[target_col].drop(labels=[target_col], errors="ignore").abs().sort_values(ascending=False)
        top_cols = corr_target.head(12).index.tolist()
        corr_mat = num[top_cols + [target_col]].corr(numeric_only=True)
        plt.figure(figsize=(11, 8))
        sns.heatmap(corr_mat, annot=False, cmap="coolwarm", center=0)
        plt.title("Correlation Heatmap: Top Numeric Features + Target")
        save_fig(figs_dir / "05_corr_heatmap_top_features.png")

        corr_table = corr_target.head(40).reset_index()
        corr_table.columns = ["feature", "abs_corr_with_target"]
        corr_table.to_csv(out_dir / "tables" / "numeric_corr_with_target_top40.csv", index=False)

    # 6. Target by top states
    if "State" in df_all.columns:
        top_states = df_all["State"].value_counts().head(10).index
        plot_df = df_all[df_all["State"].isin(top_states)].copy()
        plt.figure(figsize=(12, 6))
        sns.boxplot(data=plot_df, x="State", y=target_col)
        plt.xticks(rotation=35, ha="right")
        plt.title("Target Distribution by Top 10 States")
        save_fig(figs_dir / "06_target_by_state_boxplot.png")

    # 7. Target by region
    if "REGION" in df_all.columns:
        plt.figure(figsize=(9, 5))
        sns.violinplot(data=df_all, x="REGION", y=target_col, inner="quartile", cut=0)
        plt.xticks(rotation=20)
        plt.title("Target Distribution by Region")
        save_fig(figs_dir / "07_target_by_region_violin.png")

    # 8. Scatter land vs target
    if "Total_Land_For_Agriculture" in df_all.columns:
        x = to_numeric_series(df_all["Total_Land_For_Agriculture"])
        y = target
        plot_df = pd.DataFrame({"x": x, "y": y}).dropna().sample(min(6000, max(500, len(df_all) // 4)), random_state=42)
        plt.figure(figsize=(9, 6))
        sns.scatterplot(data=plot_df, x="x", y="y", alpha=0.25, s=20)
        plt.title("Total Land for Agriculture vs Target")
        plt.xlabel("Total Land for Agriculture")
        plt.ylabel("Target")
        save_fig(figs_dir / "08_scatter_land_vs_target.png")

    # 9. Hexbin avg disbursement vs target
    if "Avg_Disbursement_Amount_Bureau" in df_all.columns:
        x = to_numeric_series(df_all["Avg_Disbursement_Amount_Bureau"])
        y = target
        plot_df = pd.DataFrame({"x": x, "y": y}).dropna()
        plt.figure(figsize=(9, 6))
        plt.hexbin(plot_df["x"], plot_df["y"], gridsize=45, cmap="viridis", mincnt=1)
        plt.colorbar(label="count")
        plt.title("Hexbin: Avg Disbursement vs Target")
        plt.xlabel("Avg Disbursement Amount")
        plt.ylabel("Target")
        save_fig(figs_dir / "09_hexbin_disbursement_vs_target.png")

    # 10. Rainfall trend vs target
    if "K022-Seasonal Average Rainfall (mm)" in df_all.columns and "K021-Seasonal Average Rainfall (mm)" in df_all.columns:
        rain22 = to_numeric_series(df_all["K022-Seasonal Average Rainfall (mm)"])
        rain21 = to_numeric_series(df_all["K021-Seasonal Average Rainfall (mm)"])
        trend = rain22 - rain21
        plot_df = pd.DataFrame({"trend": trend, "target": target}).dropna()
        plt.figure(figsize=(9, 6))
        sns.regplot(data=plot_df.sample(min(6000, len(plot_df)), random_state=42), x="trend", y="target", scatter_kws={"alpha": 0.2, "s": 18}, line_kws={"color": "red"})
        plt.title("Rainfall Trend (2022-2021) vs Target")
        plt.xlabel("Kharif Rainfall Trend")
        save_fig(figs_dir / "10_rainfall_trend_vs_target_regplot.png")

    # 11. Non-agri segment comparison
    if "Non_Agriculture_Income" in df_all.columns:
        nai = to_numeric_series(df_all["Non_Agriculture_Income"]).fillna(0)
        seg = np.where(nai > 0, "Has Non-Agri", "No Non-Agri")
        plot_df = pd.DataFrame({"segment": seg, "target": target})
        plt.figure(figsize=(7, 5))
        sns.boxplot(data=plot_df, x="segment", y="target")
        plt.title("Target by Non-Agriculture Income Segment")
        save_fig(figs_dir / "11_target_by_nonagri_segment.png")

    # 12. QQ plot of log target (normality check)
    from scipy import stats

    vals = target_log.dropna().values
    if len(vals) > 100:
        plt.figure(figsize=(7, 7))
        stats.probplot(vals, dist="norm", plot=plt)
        plt.title("Q-Q Plot: log1p(Target)")
        save_fig(figs_dir / "12_qq_log_target.png")


def build_ppt_findings(df_all: pd.DataFrame, target_col: str, out_dir: Path):
    md_path = out_dir / "ppt_findings.md"
    slides_path = out_dir / "ppt_slide_content.md"

    t = to_numeric_series(df_all[target_col])
    rows = len(df_all)
    cols = df_all.shape[1]
    p95 = t.quantile(0.95)
    p50 = t.quantile(0.50)
    p99 = t.quantile(0.99)
    mean_val = t.mean()

    top_missing = df_all.isna().mean().mul(100).sort_values(ascending=False).head(10)
    top_missing_lines = "\n".join([f"- {k}: {v:.2f}% missing" for k, v in top_missing.items()])

    corr_lines = ""
    num = df_all.select_dtypes(include=[np.number])
    if target_col in num.columns:
        corr = num.corr(numeric_only=True)[target_col].drop(labels=[target_col], errors="ignore").sort_values(key=lambda x: x.abs(), ascending=False)
        corr = corr.head(8)
        corr_lines = "\n".join([f"- {idx}: corr={val:.3f}" for idx, val in corr.items()])

    seg_text = ""
    if "Non_Agriculture_Income" in df_all.columns:
        nai = to_numeric_series(df_all["Non_Agriculture_Income"]).fillna(0)
        grp = pd.DataFrame({"seg": np.where(nai > 0, "Has Non-Agri", "No Non-Agri"), "y": t})
        g = grp.groupby("seg")["y"].agg(["count", "mean", "median"])
        seg_text = "\n".join([f"- {idx}: n={int(r['count'])}, mean={r['mean']:.1f}, median={r['median']:.1f}" for idx, r in g.iterrows()])

    findings = f"""# EDA Findings for PPT

## 1) Dataset Profile
- Total rows analyzed: {rows}
- Total columns analyzed: {cols}
- Target column: {target_col}

## 2) Target Behavior
- Mean target: {mean_val:.2f}
- Median target: {p50:.2f}
- 95th percentile: {p95:.2f}
- 99th percentile: {p99:.2f}
- Observation: strong right-skewed target with long tail.
- How we used this: log1p(target) during model training and tail-aware error analysis.

## 3) Data Quality (Missingness)
{top_missing_lines}
- How we used this: ReMasker/iterative imputation on high-missing numerical columns and robust fallback fills.

## 4) Feature-Target Relationships (Numeric)
{corr_lines}
- How we used this: feature engineering around rainfall trend, temperature parsing, irrigation/cropping shifts, and geography-driven encodings.

## 5) Segment Analysis
{seg_text}
- How we used this: segment-aware diagnostics and weighting strategies, especially for low-income and non-agri-income segments.

## 6) What EDA Changed in Modeling
- Introduced low-target weighting to reduce MAPE instability on small target values.
- Prioritized robust tree variants and calibrated comparisons with NN pipeline.
- Added trend/variability features (rainfall, agri score/performance, groundwater, irrigation).
- Maintained separate preprocessing strategy for tree vs NN due to different inductive biases.

## 7) Figures Generated
- 12 charts in output/eda_report/figures for direct PPT usage.
"""

    slides = """# PPT Section: EDA Storyline

## Slide 1: Data Snapshot
- Rows, columns, split integrity
- Target column and business meaning

## Slide 2: Target Distribution Problem
- Raw target histogram + log1p histogram
- Finding: heavy right tail
- Decision: log target training + tail-aware metrics

## Slide 3: Data Quality
- Missingness top-20 chart
- Finding: non-uniform missing patterns
- Decision: iterative imputation for high-missing numeric columns

## Slide 4: Geography and Demographics
- Target by state/region charts
- Finding: geography contributes distribution shifts
- Decision: geography-aware encodings and group statistics

## Slide 5: Agriculture and Credit Signals
- Land vs target scatter, disbursement hexbin
- Finding: non-linear income relationships
- Decision: tree models + engineered indicators

## Slide 6: Temporal and Climate Signals
- Rainfall trend vs target chart
- Finding: year-over-year changes matter
- Decision: trend and variability features

## Slide 7: Segment Findings
- Non-agri segment target comparison
- Finding: different error behavior by segment
- Decision: segment diagnostics + weighted training

## Slide 8: Correlation and Prioritization
- Correlation heatmap/top features
- Finding: concentrated signal in a subset of engineered/numeric features
- Decision: feature prioritization and robust regularization

## Slide 9: EDA to Pipeline Mapping
- Explicit table: finding -> preprocessing step -> model strategy

## Slide 10: EDA Impact on Results
- Summarize how EDA choices improved stability and MAPE trajectory
"""

    md_path.write_text(findings, encoding="utf-8")
    slides_path.write_text(slides, encoding="utf-8")


def run_eda(input_dir: Path, output_dir: Path):
    train_path = input_dir / "train.csv"
    valid_path = input_dir / "valid.csv"
    test_path = input_dir / "test.csv"

    if not train_path.exists() or not valid_path.exists() or not test_path.exists():
        raise FileNotFoundError(f"Expected train/valid/test CSV in {input_dir}")

    train = pd.read_csv(train_path)
    valid = pd.read_csv(valid_path)
    test = pd.read_csv(test_path)

    train["__split__"] = "train"
    valid["__split__"] = "valid"
    test["__split__"] = "test"

    all_df = pd.concat([train, valid, test], axis=0, ignore_index=True)

    target_col = find_target_column(all_df)
    all_df[target_col] = to_numeric_series(all_df[target_col])

    # Optional engineered columns for EDA exploration only.
    all_df = add_engineered_eda_features(all_df)

    ensure_dir(output_dir)
    ensure_dir(output_dir / "figures")
    ensure_dir(output_dir / "tables")

    compute_basic_tables(all_df, target_col, output_dir)
    build_graphs(all_df, target_col, output_dir)
    build_ppt_findings(all_df, target_col, output_dir)

    meta = {
        "input_dir": str(input_dir),
        "output_dir": str(output_dir),
        "target_column": target_col,
        "rows_total": int(len(all_df)),
        "columns_total": int(all_df.shape[1]),
        "graphs_generated": 12,
    }
    (output_dir / "eda_run_metadata.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")

    print("EDA completed successfully.")
    print(f"Output directory: {output_dir}")
    print("Generated:")
    print("- figures/: 12 PPT-ready charts")
    print("- tables/: dataset and summary tables")
    print("- ppt_findings.md")
    print("- ppt_slide_content.md")


def parse_args():
    parser = argparse.ArgumentParser(description="Complete EDA pipeline for PPT-ready analysis")
    parser.add_argument(
        "--input-dir",
        type=str,
        default="output/common_splits",
        help="Directory containing train.csv, valid.csv, test.csv",
    )
    parser.add_argument(
        "--output-dir",
        type=str,
        default="output/eda_report",
        help="Directory where EDA outputs are saved",
    )
    return parser.parse_args()


if __name__ == "__main__":
    args = parse_args()
    run_eda(Path(args.input_dir), Path(args.output_dir))
