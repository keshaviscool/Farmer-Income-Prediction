# KDAG Intras '26 - Exact Data Preprocessing Pipelines

This README documents only the concrete preprocessing pipeline implemented in code.

Scope of this version:

- Data split and target handling
- Tree pipeline preprocessing
- Neural network pipeline preprocessing
- Feature engineering in both pipelines
- Encodings used in both pipelines
- Exact differences between both tracks

No artifact file listing is included.

## 1) Source of Truth

The following files define the preprocessing behavior:

- [data_processing/build_common_splits.py](data_processing/build_common_splits.py)
- [data_processing/tree_based_with_remasker.ipynb](data_processing/tree_based_with_remasker.ipynb)
- [data_processing/neural_network_based_approach.ipynb](data_processing/neural_network_based_approach.ipynb)

## 2) Common Data Preparation Before Model-Specific Pipelines

### 2.1 Split generation

Split generation comes from [data_processing/build_common_splits.py](data_processing/build_common_splits.py).

- Full dataset is split into train, validation, and test.
- Effective allocation is 70% train, 15% validation, 15% test.
- Both notebooks consume these same common splits for fair comparison.

### 2.2 Target column detection and transform

Both notebooks locate the target column by normalized name match for Target Variable.

- Raw target is converted to numeric.
- Missing target values are filled with 0 before transform.
- Training target is log transformed as log1p of clipped non-negative target.

Formula:

- y_train = log(1 + max(y_raw, 0))

For evaluation and reporting, predictions are brought back to original scale.

### 2.3 Initial feature matrix

For each split, the target column is dropped.

- X_train, X_valid, X_test are passed into the respective preprocessor classes.

## 3) Tree Pipeline Preprocessing

Implemented in [data_processing/tree_based_with_remasker.ipynb](data_processing/tree_based_with_remasker.ipynb) by the TreeBasedPreprocessor class.

### 3.1 Missing-value strategy with ReMasker block

High-missing numeric columns are selected for iterative imputation.

- Threshold: columns with missing ratio greater than 20%
- Imputer: IterativeImputer
- Base estimator: MLPRegressor with hidden layers (64, 32), relu, max_iter 250
- IterativeImputer max_iter: 8
- Initial strategy: median
- sample_posterior: False

Columns not covered by this block are handled later by standard median fill.

### 3.2 Feature engineering: binary indicators

The tree preprocessor creates binary helper features including:

- Has_Active_Loan from active loan amount greater than 0
- Has_NonAgri_Income from non-agri income greater than 0
- High_Housing_Wealth from housing wealth above training median
- High_Teen_Pregnancy from teen pregnancy metric above training median
- Has_Road from road-density-like field greater than 0

### 3.3 Feature engineering: loan-size category

Avg disbursement is binned into Loan_Size_Category.

- Bins: no loan, small, medium, large
- Implemented with cut-based categorical bucketing

Important: tree pipeline does not apply log transform on avg disbursement feature.

### 3.4 Feature engineering: temperature parsing

Temperature text fields are parsed to numeric min and max and then collapsed into mean.

- temp_mean = (tmin + tmax) / 2
- Applied on multiple Kharif and Rabi year fields where available

### 3.5 Feature engineering: trend and variability blocks

The tree pipeline creates season-time trend and variability features, including:

- Rainfall trend and 2-year variability
- Agri score trend and 3-year variability
- Agri performance trend and 3-year variability
- Groundwater thickness trend
- Groundwater replenishment trend
- Cropping density trend
- Irrigation growth trend

Trend pattern uses latest year minus older year. Variability uses standard deviation across the available year window.

### 3.6 Feature engineering: geography group target statistics

Group medians are learned on training target and reused in transform stage.

- State median income proxy feature
- District median income proxy feature
- Village median income proxy feature

Additional ratio features:

- Village_vs_State
- District_vs_State

Unseen groups are filled with global training-target median.

### 3.7 Categorical encodings in tree pipeline

Tree pipeline uses multiple encoding strategies by feature type.

1. One-hot encoding
- Region
- Sex
- Marital Status
- Auto-detected agro-ecological zone columns
- Auto-detected soil-type columns

2. Target encoding (mean target)
- State
- Address Type

3. Ordinal encoding
- Village category based on agri parameters: poor 0, average 1, good 2
- Village category based on socio-economic parameters: poor 0, average 1, good 2

4. Multi-hot encoding
- Type of water bodies fields are tokenized by common delimiters
- Each token becomes binary water_token feature
- If token appears in any relevant water-body column, value is 1

### 3.8 Final fill and schema alignment

After feature generation and encoding:

- Remaining numeric nulls are median-filled columnwise
- Remaining object/category values are filled with Missing and converted to category codes
- Columns are reindexed to training-time output schema
- Missing columns in validation or test are added and filled with 0

### 3.9 Scaling policy for tree pipeline

No numeric scaling is applied before tree models.

Reason in implementation: XGBoost and CatBoost are fed processed raw-scale features.

## 4) Neural Network Pipeline Preprocessing

Implemented in [data_processing/neural_network_based_approach.ipynb](data_processing/neural_network_based_approach.ipynb) by the NNBasedPreProcessor class plus downstream scaling and tensor prep.

### 4.1 Missing-value strategy with ReMasker block

Same architecture as tree, but with stricter inclusion threshold.

- Threshold: columns with missing ratio greater than 15%
- Imputer: IterativeImputer with MLPRegressor hidden layers (64, 32), relu
- IterativeImputer max_iter 8, estimator max_iter 250
- Median init, deterministic posterior

### 4.2 Feature engineering shared with tree pipeline

NN pipeline also creates:

- Active-loan and non-agri binary indicators
- Loan_Size_Category
- Housing and teen-pregnancy threshold indicators
- Temperature means
- Trend and variability blocks
- Group median and ratio features

### 4.3 NN-only feature transforms

NN pipeline applies additional numeric conditioning transforms not used in tree pipeline.

1. Log transforms on skewed numeric columns
- log1p applied to selected continuous columns such as total land, housing wealth, mat roof proxy, KCC amount, geo/agri amounts, land-holding index, road density, non-agri income, avg disbursement

2. Electricity complement feature
- New feature defined as 100 minus household electricity percentage field

These are added to improve optimization stability for neural training.

### 4.4 Categorical encodings in NN pipeline

NN pipeline uses mixed encoding with embedding-oriented integer mapping.

1. Label encoding for embedding columns
- State, City, District, Village, Zipcode
- Nearest mandi-like high-cardinality field
- Agro-ecological zone columns
- Soil-type columns

Mapping behavior:

- Train-time sorted unique categories mapped to integer ids
- Unknown values map to -1, then shifted so unknown becomes index 0

2. One-hot encoding
- Region
- Sex
- Marital Status

3. Ordinal encoding
- Same village category ordinal mapping as tree pipeline

4. Multi-hot encoding
- Same water-body tokenization and binary expansion strategy as tree pipeline

### 4.5 Scaling and split-specific numeric preparation

After preprocessing, the NN pipeline splits columns into:

- Embedding categorical columns
- Non-embedding numeric columns

Numeric block is standardized using StandardScaler.

- Fit on train numeric block only
- Transform validation and test using train statistics
- Cast to float32

### 4.6 Embedding cardinalities and safe indexing

For each embedding column:

- Cardinality is computed from train maximum index
- Minimum vocabulary size is enforced
- Validation and test values outside vocabulary are mapped to unknown index 0

### 4.7 Final tensors for model input

NN model input is split into two tensors:

- Numeric tensor: standardized float32 matrix
- Categorical tensor: long integer ids for embeddings

Training target remains the log-transformed target from the common stage.

## 5) Exact Differences Between Tree and NN Preprocessing

1. ReMasker threshold
- Tree: 20%
- NN: 15%

2. Log transforms
- Tree: no broad feature log transforms
- NN: explicit log1p transforms on selected skewed numeric fields

3. High-cardinality categorical handling
- Tree: one-hot and target encoding routes
- NN: label-encoded embedding ids

4. Target encoding usage
- Tree: used for selected columns like State and Address Type
- NN: not used as primary path for embedding columns

5. Scaling
- Tree: none
- NN: StandardScaler on non-embedding numeric features

6. Model input structure
- Tree: single processed tabular matrix
- NN: dual-input matrix pair, numeric standardized plus categorical embedding ids

## 6) End-to-End Preprocessing Flow Summary

1. Build common splits from raw dataset
2. Detect and transform target with log1p after non-negative clipping
3. Drop target from feature matrix
4. Apply ReMasker iterative imputation on high-missing numeric columns
5. Add engineered features
6. Encode categorical columns with pipeline-specific strategy
7. Fill residual nulls and align schema
8. Tree path: send processed matrix directly to tree models
9. NN path: standardize numeric block and build embedding-id categorical block

## 7) Post-Preprocessing: Tree Notebook Experiments

Experiment implementation is in [data_processing/tree_based_with_remasker.ipynb](data_processing/tree_based_with_remasker.ipynb).

### 7.1 Baseline and early search

What we tried:

1. LinearRegression, DecisionTree, RandomForest, ExtraTrees, XGBoost, CatBoost, KNN baselines.
2. Grid-tuned XGBoost and CatBoost.
3. Voting and stacking over top-performing tree models.

Why we tried it:

- Establish a clean baseline ladder before specialized weighting and residual logic.
- Test whether simple ensembling beats any single base model.

What happened:

- Strong single-tree baselines were already better than classical models.
- Grid CatBoost and strong XGB became initial anchors around low-22 MAPE range.

### 7.2 Feature-heavy experiments (mostly rejected)

What we tried:

1. Winsorization plus additional log augmentation.
2. Rare one-hot pruning.
3. Regime split pipelines based on loan/non-loan profile.

Why we tried it:

- Hypothesis that extra stabilization of tails and sparse categories would reduce error.

What happened:

- Most such feature-heavy variants degraded relative to the best weighted XGB family.
- Conclusion: preprocessing was already strong; extra complexity gave little or negative gain.

### 7.3 Weighted XGB direction (accepted core)

What we tried:

1. Low-target emphasis through sample weights.
2. Multiple threshold-weight schedules (p15, p20, p25 with different low and mid weights).
3. Residual-aware downweighting for high-error rows.

Why we tried it:

- MAPE over-penalizes errors on small targets, so low-target rows required explicit training emphasis.
- Residual spikes suggested a second layer of robustification.

What happened:

- This was the most consistently successful direction.
- Validation bests clustered around 21.54 to 21.66 MAPE before final holdout retest.

### 7.4 Specialist segmentation and risk-gated overrides (mostly rejected)

What we tried:

1. Separate specialist models for difficult segments (for example, no non-agri income rows).
2. Overfit specialist + blend back with global model.
3. Risk-gated specialist override using disagreement thresholds.

Why we tried it:

- Segment diagnostics showed some sub-populations were harder than average.

What happened:

- Complexity increased but MAPE did not beat weighted global XGB.
- Direction was de-prioritized.

### 7.5 Rounds 8 to 12 refinements

What we tried:

1. Double-down residual penalties.
2. Quantile-style blending and isotonic calibration paths.
3. Micro-sweep around best residual weighting params.
4. Tail compression and soft clipping candidates.

Why we tried it:

- Attempt to control high-percentile APE without losing center performance.

What happened:

- Small refinements were possible, but gains were marginal.
- Best stable tree family remained weighted XGB variants with conservative regularization.

## 8) Tree Model Architecture Catalog

### 8.1 Winning family pattern

Most winning tree models are weighted XGBoost variants with similar architecture ranges:

- objective: reg:squarederror
- n_estimators: roughly 1300 to 2600
- learning_rate: roughly 0.018 to 0.028
- max_depth: 6 to 7
- min_child_weight: around 4
- subsample and colsample_bytree: roughly 0.82 to 0.90
- regularization: non-zero alpha and lambda

Weighting pattern that repeatedly worked:

- low-target bucket weight around 1.7 to 2.1
- mid-target bucket weight around 1.2 to 1.35
- high-target bucket near 1.0

### 8.2 Top-19 holdout set: what each model represents

The 19-model final holdout sweep is not 19 unrelated architectures. It is a curated set across a few families:

1. Weighted XGB family: R3_XGB_A, R3_XGB_B, R3_XGB_C, I1, R2_S1 to R2_S5
2. Strong untargeted XGB family: X1_XGB_Strong, B4_XGBoost, G1_XGB_Grid
3. CatBoost family: B5_CatBoost, G2_CatBoost_Grid
4. Ensemble family: E1_VotingTop3, E2_StackingTop3
5. Feature-engineered CatBoost family: F1 and F2 variants
6. ExtraTrees family: G3_ExtraTrees_Fast

Interpretation for PPT:

- The top of the leaderboard is dominated by weighted XGB schedule variants.
- Differences among the top few are small, showing stable design rather than one lucky run.

## 9) Post-Preprocessing: NN Notebook Experiments

Experiment implementation is in [data_processing/neural_network_based_approach.ipynb](data_processing/neural_network_based_approach.ipynb).

### 9.1 Baseline NN architecture

Core model shape:

1. Input split into numeric block and embedding categorical block.
2. Embeddings concatenated with scaled numeric features.
3. MLP hidden stack with large-to-small widths (for example 1024 to 512 to 256 to 128), with BatchNorm, ReLU, and dropout.
4. Single regression head.

Training setup:

- AdamW optimizer
- early stopping on validation MAPE
- SmoothL1/Huber-style objective in baseline path

### 9.2 NN experiment progression and rationale

What we tried:

1. Baseline NN (E0).
2. Inference-only fixes: hard cap, soft-tail compression, and blend with base (E1 to E3).
3. Weighted-loss retraining to emphasize low-target regime (E4).
4. Weighted-loss + clipping variations (E5).
5. CatBoost baseline on same split and CatBoost+NN blending (E6A and E6B).

Why we tried it:

- Baseline NN showed larger tail drift and weaker small-target behavior than tree baselines.
- Weighted retraining was expected to match the successful tree-side low-target emphasis.
- Blending with CatBoost was expected to capture complementary structure.

What happened:

- Inference-only fixes gave small gains.
- Weighted retraining gave a substantial improvement.
- Best NN-track outcome came from CatBoost+NN blend.

## 10) MAPE Progression (Both Notebooks)

### 10.1 Tree track progression snapshot

Representative progression from experiments:

1. Baseline XGBoost (B4): 22.80
2. Grid CatBoost (G2): 22.59
3. Low-target weighted XGB (I1): 21.78
4. Round 3 weighted XGB family: near 21.54 to 21.76
5. Residual downweight (R4_O3): 21.54
6. Micro-sweep and tail-compression rounds: mostly 21.46 to 21.53 best-case pockets, marginal deltas
7. Final 80:20 holdout top result (R3_XGB_B): 22.07

Key message:

- The best tree idea is not a single parameter, it is the weighted low-target XGB design with robust regularization.

### 10.2 NN track progression snapshot

Representative progression from experiments:

1. Baseline NN (E0): 26.36 to 26.38
2. Post-process capping/compression (E1 to E3): around 25.99 to 26.17
3. Weighted NN retrain (E4): around 24.49 to 24.79
4. Weighted NN + clip (E5): around 24.57 to 24.78
5. CatBoost baseline on same split (E6A): around 23.10 to 23.17
6. CatBoost + weighted NN blend (E6B): around 22.64 to 22.88

Key message:

- Weighted retraining gives the major NN gain.
- The strongest NN pipeline result comes from hybrid blend, not standalone NN.

## 11) What Was Tried and Why (Decision Matrix)

### 11.1 Accepted directions

1. Low-target weighting in tree models.
Why: directly addresses MAPE sensitivity at small target values.
Outcome: biggest and most stable improvement.

2. Residual-aware robustness in tree rounds.
Why: reduce impact of extreme residual rows.
Outcome: helped stabilize high-percentile APE and supported top-tier results.

3. Weighted retraining for NN and CatBoost+NN blend.
Why: standalone NN underperformed; blend captures complementary signals.
Outcome: strong recovery from 26+ to low 22 range.

### 11.2 Rejected or de-prioritized directions

1. Heavy feature-engineering add-ons on tree path.
Why de-prioritized: inconsistent or negative deltas versus weighted XGB core.

2. Specialist segmentation pipelines.
Why de-prioritized: complexity increase without superior MAPE.

3. Aggressive post-hoc clipping/compression as primary fix.
Why de-prioritized: only minor gains unless combined with better retraining.

## 12) Final Model Story for Presentation

1. Start: shared split protocol and strong preprocessing in both tracks.
2. Tree path quickly became the strongest base performer.
3. Main discovery: low-target weighted XGB is the most reliable core architecture.
4. NN path improved significantly after weighted-loss retraining.
5. Best NN-side practical model is CatBoost + weighted NN blend.
6. Final 19-model holdout confirmed weighted XGB variants dominate top ranks.

Recommended one-line defense:

- We ran broad baselines, targeted weighting, specialist and calibration ablations, then validated a curated 19-model holdout; weighted XGB stayed best, while NN contributed most through hybrid blending.

## 13) Suggested Next Extension (Optional)

If needed, the next section can document exact training-loop pseudo-code from both notebooks:

1. optimizer, scheduler, and early-stop criteria
2. loss formulas including weighted variants
3. model selection protocol and checkpoint rules
4. final ensembling equations and freeze criteria
