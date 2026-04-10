from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

import pandas as pd
from sklearn.model_selection import train_test_split


def _norm(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", str(text).lower())


def resolve_target_column(columns: list[str], target_prefix: str) -> str:
    exact = [c for c in columns if _norm(c) == _norm(target_prefix)]
    if exact:
        return exact[0]

    starts = [c for c in columns if _norm(c).startswith(_norm(target_prefix))]
    if starts:
        return starts[0]

    raise ValueError(f"Could not resolve target column with prefix '{target_prefix}'.")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Create common train/valid/test splits for all modeling notebooks."
    )
    parser.add_argument(
        "--input",
        type=str,
        default="ps/train.csv",
        help="Path to full training CSV (relative to repo root by default).",
    )
    parser.add_argument(
        "--output-dir",
        type=str,
        default="output/common_splits",
        help="Directory where train/valid/test CSVs will be written.",
    )
    parser.add_argument(
        "--target-prefix",
        type=str,
        default="Target_Variable",
        help="Prefix used to detect target column name.",
    )
    parser.add_argument(
        "--train-size",
        type=float,
        default=0.70,
        help="Fraction of rows used for train split.",
    )
    parser.add_argument(
        "--valid-size",
        type=float,
        default=0.15,
        help="Fraction of rows used for valid split.",
    )
    parser.add_argument(
        "--test-size",
        type=float,
        default=0.15,
        help="Fraction of rows used for test split.",
    )
    parser.add_argument(
        "--random-state",
        type=int,
        default=42,
        help="Random seed for reproducible splits.",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()

    if not (0 < args.train_size < 1 and 0 < args.valid_size < 1 and 0 < args.test_size < 1):
        raise ValueError("train/valid/test fractions must each be in (0, 1).")

    total = args.train_size + args.valid_size + args.test_size
    if abs(total - 1.0) > 1e-9:
        raise ValueError("train/valid/test fractions must sum to 1.0.")

    repo_root = Path(__file__).resolve().parents[1]
    input_path = (repo_root / args.input).resolve()
    output_dir = (repo_root / args.output_dir).resolve()
    output_dir.mkdir(parents=True, exist_ok=True)

    df = pd.read_csv(input_path)
    target_col = resolve_target_column(df.columns.tolist(), args.target_prefix)

    # Keep rows with valid target values only so all downstream models use the same ground truth set.
    target_numeric = pd.to_numeric(df[target_col], errors="coerce")
    df = df.loc[target_numeric.notna()].copy()

    train_df, temp_df = train_test_split(
        df,
        test_size=(1.0 - args.train_size),
        random_state=args.random_state,
        shuffle=True,
    )

    valid_share_of_temp = args.valid_size / (args.valid_size + args.test_size)
    valid_df, test_df = train_test_split(
        temp_df,
        train_size=valid_share_of_temp,
        random_state=args.random_state,
        shuffle=True,
    )

    train_path = output_dir / "train.csv"
    valid_path = output_dir / "valid.csv"
    test_path = output_dir / "test.csv"

    train_df.to_csv(train_path, index=False)
    valid_df.to_csv(valid_path, index=False)
    test_df.to_csv(test_path, index=False)

    metadata = {
        "input": str(input_path),
        "target_column": target_col,
        "random_state": args.random_state,
        "fractions": {
            "train": args.train_size,
            "valid": args.valid_size,
            "test": args.test_size,
        },
        "rows": {
            "train": int(len(train_df)),
            "valid": int(len(valid_df)),
            "test": int(len(test_df)),
            "total": int(len(df)),
        },
    }
    (output_dir / "split_metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    print("Common splits created:")
    print(f"  train: {train_path} -> {train_df.shape}")
    print(f"  valid: {valid_path} -> {valid_df.shape}")
    print(f"  test : {test_path} -> {test_df.shape}")
    print(f"  target column: {target_col}")


if __name__ == "__main__":
    main()
