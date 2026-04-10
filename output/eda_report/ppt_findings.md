# EDA Findings for PPT

## 1) Dataset Profile
- Total rows analyzed: 40774
- Total columns analyzed: 116
- Target column: Target_Variable/Total Income

## 2) Target Behavior
- Mean target: 1218833.86
- Median target: 950000.00
- 95th percentile: 2238375.00
- 99th percentile: 6210800.00
- Observation: strong right-skewed target with long tail.
- How we used this: log1p(target) during model training and tail-aware error analysis.

## 3) Data Quality (Missingness)
- Avg_Disbursement_Amount_Bureau: 43.34% missing
- Location: 35.61% missing
- Ownership: 35.61% missing
- Address type: 35.61% missing
- perc_Households_do_not_have_KCC_With_The_Credit_Limit_Of_50k: 0.39% missing
- Women_15_19_Mothers_or_Pregnant_at_time_of_survey: 0.39% missing
- Perc_of_house_with_6plus_room: 0.39% missing
- Households_with_improved_Sanitation_Facility: 0.39% missing
- perc_of_Wall_material_with_Burnt_brick: 0.39% missing
- mat_roof_Metal_GI_Asbestos_sheets: 0.39% missing
- How we used this: ReMasker/iterative imputation on high-missing numerical columns and robust fallback fills.

## 4) Feature-Target Relationships (Numeric)
- Non_Agriculture_Income: corr=0.939
- Total_Land_For_Agriculture: corr=0.091
- perc_of_pop_living_in_hh_electricity: corr=0.057
- eda_has_nonagri_income: corr=0.043
- Rabi Seasons Seasonal average groundwater replenishment rate (cm) in 2020: corr=-0.034
- Kharif Seasons  Seasonal average groundwater replenishment rate (cm) in 2022: corr=-0.033
- Kharif Seasons Kharif Season Irrigated area in 2021: corr=0.030
- Rabi Seasons  Season Irrigated area in 2022: corr=0.030
- How we used this: feature engineering around rainfall trend, temperature parsing, irrigation/cropping shifts, and geography-driven encodings.

## 5) Segment Analysis
- Has Non-Agri: n=29207, mean=1275807.8, median=988800.0
- No Non-Agri: n=11567, mean=1074973.1, median=900000.0
- How we used this: segment-aware diagnostics and weighting strategies, especially for low-income and non-agri-income segments.

## 6) What EDA Changed in Modeling
- Introduced low-target weighting to reduce MAPE instability on small target values.
- Prioritized robust tree variants and calibrated comparisons with NN pipeline.
- Added trend/variability features (rainfall, agri score/performance, groundwater, irrigation).
- Maintained separate preprocessing strategy for tree vs NN due to different inductive biases.

## 7) Figures Generated
- 12 charts in output/eda_report/figures for direct PPT usage.
