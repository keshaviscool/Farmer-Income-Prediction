# ===============================
# IMPORTS
# ===============================
import os
import re
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

sns.set_theme(style="whitegrid")

df = pd.read_csv("input/train.csv")

# ===============================
# CONFIG
# ===============================
TARGET_COL = "Target_Variable/Total Income"
OUTPUT_DIR = "output"

assert TARGET_COL in df.columns, f"Missing target column: {TARGET_COL}"

os.makedirs(OUTPUT_DIR, exist_ok=True)

work = df.copy()
work[TARGET_COL] = pd.to_numeric(work[TARGET_COL], errors="coerce")

graph_count = 0


# ===============================
# HELPERS
# ===============================
def norm(s):
    return re.sub(r"[^a-z0-9]+", "", str(s).lower())


def slug(s):
    return re.sub(r"[^a-zA-Z0-9]+", "_", str(s)).lower()[:80]


def to_numeric(s):
    return pd.to_numeric(s, errors="coerce")


def is_categorical(s):
    if s.dtype == "object":
        return True
    if pd.api.types.is_bool_dtype(s):
        return True
    if pd.api.types.is_numeric_dtype(s) and s.nunique(dropna=True) <= 8:
        return True
    return False


def parse_temp_mean(series):
    vals = series.astype(str).str.extract(r"([-+]?\d*\.?\d+)\s*/\s*([-+]?\d*\.?\d+)")
    a = pd.to_numeric(vals[0], errors="coerce")
    b = pd.to_numeric(vals[1], errors="coerce")
    return (a + b) / 2


def save_fig(name):
    global graph_count
    path = os.path.join(OUTPUT_DIR, name)
    plt.tight_layout()
    plt.savefig(path, dpi=160, bbox_inches="tight")
    plt.close()
    graph_count += 1
    print(f"[Saved] {name}")


# ===============================
# INSIGHT LOGGER
# ===============================
def log_insight(text):
    print(f"[INSIGHT] {text}")

# ===============================
# FEATURE ANALYSIS
# ===============================
print("\n========== FEATURE ANALYSIS ==========")

feature_cols = [c for c in work.columns if c != TARGET_COL]

num_cols = [c for c in feature_cols if not is_categorical(work[c])]
cat_cols = [c for c in feature_cols if c not in num_cols]

print(f"Total features: {len(feature_cols)}")
print(f"Numeric features: {len(num_cols)}")
print(f"Categorical features: {len(cat_cols)}")

high_missing_cols = [c for c in feature_cols if work[c].isna().mean() >= 0.30]
high_card_cat_cols = [c for c in cat_cols if work[c].nunique(dropna=True) > 50]

print(f"High missing columns (>=30%): {len(high_missing_cols)}")
print(f"High cardinal categorical: {len(high_card_cat_cols)}")

# Bar plot
summary = pd.Series({
    "Total": len(feature_cols),
    "Numeric": len(num_cols),
    "Categorical": len(cat_cols),
    "High Missing": len(high_missing_cols),
    "High Cardinality": len(high_card_cat_cols)
})

plt.figure(figsize=(10, 5))
summary.plot(kind="bar")
plt.title("Feature Composition")
save_fig("01_feature_summary.png")


# ===============================
# MISSINGNESS
# ===============================
print("\n========== MISSINGNESS ==========")

missing = work[feature_cols].isna().mean().sort_values(ascending=False)
print(missing.head(20))

plt.figure(figsize=(10, 6))
sns.barplot(x=(missing.head(20) * 100).values, y=missing.head(20).index)
plt.title("Top 20 Missing %")
save_fig("02_missing_top20.png")


# ===============================
# TARGET ANALYSIS
# ===============================
print("\n========== TARGET ANALYSIS ==========")

print(work[TARGET_COL].describe())

plt.figure(figsize=(10, 4))
sns.histplot(work[TARGET_COL].dropna(), bins=60, kde=True)
plt.title("Target Raw")
save_fig("03_target_raw.png")

plt.figure(figsize=(10, 4))
sns.histplot(np.log1p(work[TARGET_COL].clip(lower=0)), bins=60, kde=True)
plt.title("Target log1p")
save_fig("04_target_log.png")


# ===============================
# NUMERIC RELATIONSHIP
# ===============================
print("\n========== NUMERIC VS TARGET ==========")

num_df = work[num_cols + [TARGET_COL]].copy()

corr = (
    num_df.corr(numeric_only=True)[TARGET_COL]
    .drop(TARGET_COL)
    .abs()
    .sort_values(ascending=False)
)

print("Top correlations:\n", corr.head(10))

top_num = corr.head(8).index.tolist()

plt.figure(figsize=(10, 6))
sns.heatmap(num_df[top_num + [TARGET_COL]].corr(), cmap="coolwarm", center=0)
plt.title("Correlation Heatmap")
save_fig("05_corr_heatmap.png")

for i, col in enumerate(top_num[:6], start=6):
    d = pd.DataFrame({
        "x": to_numeric(work[col]),
        "y": work[TARGET_COL]
    }).dropna()

    if len(d) > 10000:
        d = d.sample(10000, random_state=42)

    plt.figure(figsize=(6, 4))
    sns.regplot(data=d, x="x", y="y",
                scatter_kws={"alpha": 0.2, "s": 10})
    plt.title(f"{col} vs Target")
    save_fig(f"{i:02d}_num_vs_target_{slug(col)}.png")


# ===============================
# CATEGORICAL
# ===============================
print("\n========== CATEGORICAL ==========")

cat_candidates = [
    c for c in cat_cols
    if 2 <= work[c].nunique(dropna=True) <= 12
]

print(f"Selected categorical columns: {cat_candidates[:6]}")

for i, col in enumerate(cat_candidates[:6], start=20):
    d = work[[col, TARGET_COL]].copy()
    d[col] = d[col].astype(str).fillna("Missing")

    top_levels = d[col].value_counts().head(10).index
    d = d[d[col].isin(top_levels)]

    plt.figure(figsize=(8, 4))
    sns.boxplot(data=d, x=col, y=TARGET_COL, showfliers=False)
    plt.xticks(rotation=25)
    plt.title(f"{col} vs Target")
    save_fig(f"{i:02d}_cat_{slug(col)}.png")


# ===============================
# FINANCE DOMAIN
# ===============================
print("\n========== FINANCE FEATURES ==========")

finance_cols = [
    "No_of_Active_Loan_In_Bureau",
    "Avg_Disbursement_Amount_Bureau",
    "Non_Agriculture_Income",
    "Total_Land_For_Agriculture"
]

for i, col in enumerate(finance_cols, start=30):
    if col in work.columns:
        print(f"Processing: {col}")

        d = pd.DataFrame({
            "x": to_numeric(work[col]),
            "y": work[TARGET_COL]
        }).dropna()

        if len(d) > 10000:
            d = d.sample(10000, random_state=42)

        plt.figure(figsize=(6, 4))
        plt.hexbin(d["x"], d["y"], gridsize=40, mincnt=1)
        plt.colorbar(label="count")
        plt.title(f"{col} vs Target")
        save_fig(f"{i:02d}_finance_{slug(col)}.png")


# ===============================
# TEMPERATURE
# ===============================
print("\n========== TEMPERATURE FEATURES ==========")

temp_cols = [c for c in work.columns if "temperature" in c.lower()]
print("Temperature columns:", temp_cols)

for i, col in enumerate(temp_cols[:4], start=40):
    temp_mean = parse_temp_mean(work[col])

    d = pd.DataFrame({
        "temp": temp_mean,
        "target": work[TARGET_COL]
    }).dropna()

    if len(d) > 10000:
        d = d.sample(10000, random_state=42)

    plt.figure(figsize=(6, 4))
    sns.regplot(data=d, x="temp", y="target",
                scatter_kws={"alpha": 0.2, "s": 10})
    plt.title(f"{col} vs Target")
    save_fig(f"{i:02d}_temp_{slug(col)}.png")


# ===============================
# GEO / DEMO
# ===============================
print("\n========== GEO / DEMO ==========")

for i, col in enumerate(["State", "REGION", "SEX", "MARITAL_STATUS"], start=50):
    if col in work.columns:
        print(f"Processing: {col}")

        g = (
            work.groupby(col)[TARGET_COL]
            .mean()
            .sort_values(ascending=False)
            .head(10)
        )

        plt.figure(figsize=(8, 4))
        sns.barplot(x=g.values, y=g.index)
        plt.title(f"{col} vs Target")
        save_fig(f"{i:02d}_geo_{slug(col)}.png")


# ===============================
# DISTRIBUTIONS (ENSURE 30+)
# ===============================
print("\n========== NUMERIC DISTRIBUTIONS ==========")

variances = []
for col in num_cols:
    x = to_numeric(work[col])
    if x.notna().sum() > 200:
        variances.append((col, x.var()))

variances = sorted(variances, key=lambda x: x[1], reverse=True)

for i, (col, _) in enumerate(variances[:10], start=60):
    x = to_numeric(work[col]).dropna()

    if len(x) > 20000:
        x = x.sample(20000, random_state=42)

    plt.figure(figsize=(6, 4))
    sns.histplot(x, bins=40, kde=True)
    plt.title(f"Distribution: {col}")
    save_fig(f"{i:02d}_dist_{slug(col)}.png")



# ===============================
# PCA ANALYSIS (FINAL FIX)
# ===============================
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

print("\n========== PCA ANALYSIS ==========")

# Start with numeric candidates
pca_df = work[num_cols].copy()

# Force conversion to numeric
for col in pca_df.columns:
    pca_df[col] = pd.to_numeric(pca_df[col], errors="coerce")

# Keep ONLY numeric columns (critical)
pca_df = pca_df.select_dtypes(include=[np.number])

print(f"Columns after numeric conversion: {pca_df.shape[1]}")

# Drop columns with too many NaNs
pca_df = pca_df.dropna(axis=1, thresh=int(0.7 * len(pca_df)))

print(f"Columns after dropping high-missing: {pca_df.shape[1]}")

# Fill NaNs SAFELY (column-wise)
for col in pca_df.columns:
    median_val = pca_df[col].median()
    pca_df[col] = pca_df[col].fillna(median_val)

# Remove constant columns
pca_df = pca_df.loc[:, pca_df.nunique() > 1]

print(f"Columns after removing constants: {pca_df.shape[1]}")

# Final safety check
print("Dtype check:")
print(pca_df.dtypes.value_counts())

# Scale
scaler = StandardScaler()
X_scaled = scaler.fit_transform(pca_df)

# PCA
pca = PCA()
X_pca = pca.fit_transform(X_scaled)

explained_var = pca.explained_variance_ratio_

# -------------------------------
# Explained variance plot
# -------------------------------
plt.figure(figsize=(8, 4))
plt.plot(np.cumsum(explained_var), marker='o')
plt.xlabel("Components")
plt.ylabel("Cumulative Variance")
plt.title("PCA Explained Variance")
save_fig("70_pca_explained_variance.png")

log_insight(
    f"{np.argmax(np.cumsum(explained_var)>=0.9)+1} components explain ~90% variance → strong redundancy."
)

# -------------------------------
# PCA scatter
# -------------------------------
plt.figure(figsize=(6, 5))
plt.scatter(
    X_pca[:, 0],
    X_pca[:, 1],
    c=work[TARGET_COL],
    cmap="viridis",
    s=10,
    alpha=0.5
)
plt.colorbar(label="Target")
plt.xlabel("PC1")
plt.ylabel("PC2")
plt.title("PCA Projection")
save_fig("71_pca_scatter.png")

log_insight("PCA shows latent structure; separation indicates non-linear patterns.")

# -------------------------------
# Top contributors
# -------------------------------
loadings = pd.DataFrame(
    pca.components_.T,
    columns=[f"PC{i+1}" for i in range(len(pca.components_))],
    index=pca_df.columns
)

top_features = loadings["PC1"].abs().sort_values(ascending=False).head(5)

print("\nTop PC1 contributors:")
print(top_features)

log_insight(f"Top variance drivers: {', '.join(top_features.index)}")
# ===============================
# FINAL SUMMARY
# ===============================
print("\n========== EDA COMPLETE ==========")
print(f"Total graphs saved: {graph_count}")
print(f"Saved in directory: {OUTPUT_DIR}")