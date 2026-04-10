# PPT Section: EDA Storyline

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
