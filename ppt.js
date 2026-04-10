const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "Farmer Income Prediction - Team 4";

// Color Palette: earthy greens + clean whites for agriculture theme
const C = {
  dark: "1A3A2A",       // dark forest green
  mid: "2E6B4A",        // medium green
  accent: "4CAF82",     // bright mint
  light: "E8F5EE",      // very light green
  white: "FFFFFF",
  offwhite: "F4F7F5",
  grey: "6B7C73",
  lightgrey: "D4DDD8",
  gold: "F5A623",
  red: "E05252",
  text: "1A2E22",
};

function makeShadow() {
  return { type: "outer", blur: 8, offset: 3, angle: 135, color: "000000", opacity: 0.12 };
}

// ─────────────────────────────────────────────
// SLIDE 1: TITLE SLIDE
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.dark };

  // Left accent bar
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.18, h: 5.625, fill: { color: C.accent }, line: { color: C.accent } });

  // Subtle grid pattern via rectangles
  s.addShape(pres.shapes.RECTANGLE, { x: 0.18, y: 0, w: 9.82, h: 5.625, fill: { color: C.dark }, line: { color: C.dark } });

  // Big decorative circle (background)
  s.addShape(pres.shapes.OVAL, { x: 6.5, y: -1.5, w: 5.5, h: 5.5, fill: { color: C.mid, transparency: 80 }, line: { color: C.mid, transparency: 80 } });
  s.addShape(pres.shapes.OVAL, { x: 7.2, y: -0.8, w: 3.8, h: 3.8, fill: { color: C.accent, transparency: 85 }, line: { color: C.accent, transparency: 85 } });

  // Tag
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.9, w: 2.2, h: 0.38, fill: { color: C.accent }, line: { color: C.accent } });
  s.addText("KDAG INTRA HACKATHON '26", { x: 0.5, y: 0.9, w: 2.2, h: 0.38, fontSize: 8.5, bold: true, color: C.dark, align: "center", valign: "middle", margin: 0 });

  s.addText("Farmer Income\nPrediction", { x: 0.5, y: 1.45, w: 7.5, h: 1.9, fontSize: 52, bold: true, color: C.white, fontFace: "Calibri" });

  s.addText("Predicting annual income of unbanked farmers using tree-based ML models", {
    x: 0.5, y: 3.45, w: 6.5, h: 0.6, fontSize: 16, color: C.accent, italic: true, fontFace: "Calibri"
  });

  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 4.15, w: 3.8, h: 0.05, fill: { color: C.accent, transparency: 40 }, line: { color: C.accent, transparency: 40 } });

  s.addText("Team 4", { x: 0.5, y: 4.3, w: 2, h: 0.4, fontSize: 14, color: C.lightgrey, bold: true });
  s.addText("March 17, 2026", { x: 0.5, y: 4.75, w: 3, h: 0.35, fontSize: 11, color: C.grey });

  // Stats callout on right
  s.addShape(pres.shapes.RECTANGLE, { x: 7.2, y: 2.2, w: 2.4, h: 2.9, fill: { color: C.mid }, line: { color: C.accent }, shadow: makeShadow() });
  s.addText("~21.3%", { x: 7.2, y: 2.35, w: 2.4, h: 0.8, fontSize: 30, bold: true, color: C.accent, align: "center" });
  s.addText("Best MAPE", { x: 7.2, y: 3.1, w: 2.4, h: 0.35, fontSize: 11, color: C.white, align: "center" });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.45, y: 3.5, w: 1.9, h: 0.02, fill: { color: C.accent, transparency: 50 }, line: { color: C.accent, transparency: 50 } });
  s.addText("40,774 rows\n105 features\n13+ rounds", { x: 7.2, y: 3.6, w: 2.4, h: 0.9, fontSize: 10, color: C.lightgrey, align: "center" });
}

// ─────────────────────────────────────────────
// SLIDE 2: THE PROBLEM — WHAT ARE WE SOLVING?
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("THE PROBLEM — WHAT ARE WE SOLVING?", { x: 0.35, y: 0, w: 9, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  // Big question block
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 2.05, w: 6.0, h: 0.95, fill: { color: C.dark }, line: { color: C.dark }, shadow: makeShadow() });
  s.addText("How much does a farmer earn in a year?", { x: 0.35, y: 2.05, w: 6.0, h: 0.95, fontSize: 20, bold: true, color: C.white, align: "center", valign: "middle" });

  // Why hard
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 3.1, w: 2.8, h: 2.3, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 3.1, w: 2.8, h: 0.38, fill: { color: C.red }, line: { color: C.red } });
  s.addText("WHY IT'S HARD", { x: 0.35, y: 3.1, w: 2.8, h: 0.38, fontSize: 11, bold: true, color: C.white, align: "center", valign: "middle", charSpacing: 1 });
  s.addText([
    { text: "• No bank accounts or credit history\n", options: { breakLine: false } },
    { text: "• Irregular seasonal income\n", options: { breakLine: false } },
    { text: "• Income depends on weather, soil, crop prices\n", options: { breakLine: false } },
    { text: "• Geographic variation across states/districts\n", options: { breakLine: false } },
    { text: "• Mix of agriculture + non-farm income", options: {} },
  ], { x: 0.5, y: 3.55, w: 2.5, h: 1.7, fontSize: 10.5, color: C.text, lineSpacingMultiple: 1.4 });

  // Dataset block
  s.addShape(pres.shapes.RECTANGLE, { x: 3.4, y: 3.1, w: 2.8, h: 2.3, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 3.4, y: 3.1, w: 2.8, h: 0.38, fill: { color: C.mid }, line: { color: C.mid } });
  s.addText("WHAT DATA WE HAVE", { x: 3.4, y: 3.1, w: 2.8, h: 0.38, fontSize: 11, bold: true, color: C.white, align: "center", valign: "middle", charSpacing: 1 });
  s.addText([
    { text: "• Demographics (age, education, region)\n", options: {} },
    { text: "• Land & agriculture (farm size, soil type)\n", options: {} },
    { text: "• Climate (rainfall, temperature, humidity)\n", options: {} },
    { text: "• Economic indicators (commodity prices)\n", options: {} },
    { text: "• Bureau data (loans, disbursements)", options: {} },
  ], { x: 3.55, y: 3.55, w: 2.5, h: 1.7, fontSize: 10.5, color: C.text, lineSpacingMultiple: 1.4 });

  // Our goal
  s.addShape(pres.shapes.RECTANGLE, { x: 6.45, y: 3.1, w: 3.2, h: 2.3, fill: { color: C.dark }, line: { color: C.dark }, shadow: makeShadow() });
  s.addText("OUR GOAL", { x: 6.45, y: 3.2, w: 3.2, h: 0.3, fontSize: 11, bold: true, color: C.accent, align: "center", charSpacing: 1 });
  s.addText("Minimize MAPE", { x: 6.45, y: 3.55, w: 3.2, h: 0.55, fontSize: 22, bold: true, color: C.white, align: "center" });
  s.addText("Mean Absolute\nPercentage Error", { x: 6.45, y: 4.1, w: 3.2, h: 0.55, fontSize: 12, color: C.accent, align: "center" });
  s.addText("= Average of |actual − predicted| / actual", { x: 6.6, y: 4.7, w: 2.9, h: 0.45, fontSize: 9.5, color: C.lightgrey, align: "center", italic: true });

  // Stats row
  const stats = [
    { val: "40,774", label: "Total Rows" },
    { val: "105", label: "Raw Features" },
    { val: "214", label: "Engineered Features" },
    { val: "70/15/15", label: "Train/Val/Test Split" },
  ];
  stats.forEach((st, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: 0.35 + i * 2.3, y: 0.9, w: 2.1, h: 0.95, fill: { color: C.accent }, line: { color: C.accent } });
    s.addText(st.val, { x: 0.35 + i * 2.3, y: 0.9, w: 2.1, h: 0.55, fontSize: 20, bold: true, color: C.dark, align: "center", valign: "bottom" });
    s.addText(st.label, { x: 0.35 + i * 2.3, y: 1.42, w: 2.1, h: 0.35, fontSize: 9, color: C.dark, align: "center" });
  });
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("DATA PIPELINE & FEATURE ENGINEERING", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  // Flow pipeline boxes
  const steps = [
    { title: "Raw CSV", sub: "105 features\n40,774 rows", color: C.grey },
    { title: "Clean &\nResolve Cols", sub: "Fuzzy column name\nmatching", color: C.mid },
    { title: "Imputation", sub: "IterativeImputer\nfor missing values", color: C.mid },
    { title: "Feature\nEngineering", sub: "214 features\ncreated", color: C.accent },
    { title: "Log1p\nTarget", sub: "Skew reduction\nbefore training", color: C.gold },
  ];

  steps.forEach((st, i) => {
    const x = 0.3 + i * 1.9;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 0.95, w: 1.65, h: 1.35, fill: { color: st.color }, line: { color: st.color }, shadow: makeShadow() });
    s.addText(st.title, { x, y: 1.0, w: 1.65, h: 0.55, fontSize: 11, bold: true, color: C.white, align: "center", valign: "middle" });
    s.addText(st.sub, { x, y: 1.55, w: 1.65, h: 0.65, fontSize: 8.5, color: i === 3 ? C.dark : C.lightgrey, align: "center" });
    if (i < 4) {
      s.addShape(pres.shapes.RECTANGLE, { x: x + 1.65, y: 1.52, w: 0.25, h: 0.08, fill: { color: C.grey }, line: { color: C.grey } });
      s.addShape(pres.shapes.OVAL, { x: x + 1.87, y: 1.48, w: 0.12, h: 0.16, fill: { color: C.grey }, line: { color: C.grey } });
    }
  });

  // Feature categories
  s.addText("KEY ENGINEERED FEATURE GROUPS", { x: 0.35, y: 2.55, w: 9.3, h: 0.35, fontSize: 12, bold: true, color: C.dark, charSpacing: 1 });

  const cats = [
    { icon: "📍", name: "Geographic Income Medians", desc: "State, Region, City, District, Village, Zipcode median income — captures location-based earning potential" },
    { icon: "🌧️", name: "Seasonal Trend Features", desc: "Kharif + Rabi rainfall trends, AgriScore trends, cropping density — 17 trend features total" },
    { icon: "🏦", name: "Bureau & Economic Signals", desc: "Non-Agri income, active loans, avg disbursement, KCC credit limit indicators" },
    { icon: "🏠", name: "Infrastructure Proxies", desc: "Metal roof %, pucca house %, sanitation access, road density — proxy for economic status" },
    { icon: "📊", name: "Has_NonAgri_Income Flag", desc: "Binary flag — biggest segmentation insight: farmers with non-agri income are 6% easier to predict" },
    { icon: "🔢", name: "One-Hot Categoricals", desc: "State, crop type, soil type etc. — 130 one-hot features, pruned rare (<0.5%) ones" },
  ];

  cats.forEach((c, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.35 + col * 3.22;
    const y = 3.05 + row * 1.1;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 3.0, h: 0.95, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.08, h: 0.95, fill: { color: C.accent }, line: { color: C.accent } });
    s.addText(c.name, { x: x + 0.18, y: y + 0.07, w: 2.75, h: 0.3, fontSize: 10, bold: true, color: C.dark });
    s.addText(c.desc, { x: x + 0.18, y: y + 0.38, w: 2.75, h: 0.48, fontSize: 8.5, color: C.grey, lineSpacingMultiple: 1.2 });
  });
}

// ─────────────────────────────────────────────
// SLIDE 4: EXPERIMENT JOURNEY — ALL APPROACHES
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("EXPERIMENT JOURNEY — HOW WE EVOLVED", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  s.addText("14 rounds of experiments. Each building on what worked. Here's our thinking:", {
    x: 0.35, y: 0.85, w: 9.3, h: 0.35, fontSize: 12, color: C.grey, italic: true
  });

  const phases = [
    {
      phase: "Phase 1: Baseline",
      color: C.grey,
      exps: [
        { name: "Linear Regression", mape: "28.1%", note: "Too simple — can't capture non-linear farm economics" },
        { name: "Decision Tree", mape: "28.8%", note: "Overfits, bad generalization" },
        { name: "KNN", mape: "32.9%", note: "Slow, poor on high-dim data" },
        { name: "Random Forest", mape: "23.9%", note: "Better! Ensembles > single trees" },
      ]
    },
    {
      phase: "Phase 2: Gradient Boosting",
      color: C.mid,
      exps: [
        { name: "XGBoost (600 trees)", mape: "22.7%", note: "Much better — handles mixed feature types" },
        { name: "CatBoost (700 iter)", mape: "23.0%", note: "Strong on categoricals" },
        { name: "LightGBM (700 trees)", mape: "22.3%", note: "Fastest + best — became our base!" },
      ]
    },
    {
      phase: "Phase 3: Ensembles",
      color: C.accent,
      exps: [
        { name: "VotingTop3", mape: "22.2%", note: "LGBM+CatBoost+LGBM avg — slight edge" },
        { name: "StackingTop3", mape: "22.3%", note: "Meta-learner on top — marginal gain" },
        { name: "Grid Search (LGBM)", mape: "22.6%", note: "Param sweep — num_leaves=63 key finding" },
      ]
    },
  ];

  phases.forEach((ph, pi) => {
    const y0 = 1.35 + pi * 1.35;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: y0, w: 1.55, h: 1.1, fill: { color: ph.color }, line: { color: ph.color } });
    s.addText(ph.phase, { x: 0.3, y: y0, w: 1.55, h: 1.1, fontSize: 9, bold: true, color: C.white, align: "center", valign: "middle" });

    ph.exps.forEach((exp, ei) => {
      const x = 2.0 + ei * 2.6;
      s.addShape(pres.shapes.RECTANGLE, { x, y: y0, w: 2.45, h: 1.1, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
      s.addShape(pres.shapes.RECTANGLE, { x, y: y0, w: 2.45, h: 0.08, fill: { color: ph.color }, line: { color: ph.color } });
      s.addText(exp.name, { x: x + 0.1, y: y0 + 0.14, w: 2.25, h: 0.3, fontSize: 10, bold: true, color: C.dark });
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.1, y: y0 + 0.46, w: 0.65, h: 0.26, fill: { color: ph.color }, line: { color: ph.color } });
      s.addText(exp.mape, { x: x + 0.1, y: y0 + 0.46, w: 0.65, h: 0.26, fontSize: 11, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
      s.addText(exp.note, { x: x + 0.85, y: y0 + 0.47, w: 1.55, h: 0.55, fontSize: 8, color: C.grey, lineSpacingMultiple: 1.2 });
    });
  });

  // Why we focused on LGBM
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 4.45, w: 9.4, h: 0.9, fill: { color: C.dark }, line: { color: C.dark }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 4.45, w: 0.08, h: 0.9, fill: { color: C.gold }, line: { color: C.gold } });
  s.addText("WHY WE FOCUSED ON LightGBM:", { x: 0.55, y: 4.5, w: 2.2, h: 0.35, fontSize: 10, bold: true, color: C.gold });
  s.addText("Fastest training on 40K rows  •  Best MAPE in all baseline comparisons  •  num_leaves=63 sweet spot (not too deep, not too shallow)  •  Handles our 214 engineered features efficiently  •  Supports sample weighting — critical for our MAPE optimization strategy", {
    x: 0.55, y: 4.83, w: 8.9, h: 0.4, fontSize: 9.5, color: C.lightgrey
  });
}

// ─────────────────────────────────────────────
// SLIDE 5: LGBM DEEP DIVE — EXPERIMENTS ROUNDS 1-7
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("LIGHTGBM EXPERIMENTS — ROUNDS 1 TO 7", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  s.addText("Systematic improvements to LightGBM — each round had a clear hypothesis", {
    x: 0.35, y: 0.85, w: 9.3, h: 0.32, fontSize: 11.5, color: C.grey, italic: true
  });

  const rounds = [
    { rnd: "R1 Baseline", hypo: "Test LightGBM with default settings", result: "MAPE: 22.28%", insight: "Strong start. num_leaves=31 is default", outcome: "neutral", mape: 22.28 },
    { rnd: "R2 Low-Target\nWeighting", hypo: "MAPE penalizes % errors → small-income farmers hurt more. Give them higher sample weights during training", result: "MAPE: 21.51% ✓", insight: "p25 threshold with w=2.1, mid=1.35 best combo. Our key breakthrough!", outcome: "win", mape: 21.51 },
    { rnd: "R3 LGB Variants\n+ Blending", hypo: "Multiple LGB models with slightly different hyperparams, then blend their predictions (mean/median)", result: "MAPE: 21.56%", insight: "Median blend slightly better than mean. Not a major gain over R2", outcome: "marginal", mape: 21.56 },
    { rnd: "R4 Outlier\nHandling", hypo: "Extreme residual errors (top 1%) bias training. Downweight rows where model makes huge mistakes", result: "MAPE: 21.41% ✓", insight: "Residual-aware downweighting (R4_O3) works. Removing outliers hurt — model needs them", outcome: "win", mape: 21.41 },
    { rnd: "R5 Segment\nSpecialist", hypo: "Farmers without non-agri income (28% of data) have higher MAPE. Train specialist model for them", result: "MAPE: 21.57%", insight: "Specialist model hurt! Not enough data for segment-only training. Global model wins", outcome: "loss", mape: 21.76 },
    { rnd: "R6 Overfit\nSpecialist", hypo: "Use intentionally high-capacity (n=2600, max_depth=11) model only on the hard segment", result: "MAPE: 21.94%", insight: "Overfitting confirmed — worse on validation. The segment doesn't have unique patterns", outcome: "loss", mape: 21.94 },
    { rnd: "R7 Risk-Gated\nOverride", hypo: "Only override global model on highest-risk rows using a confidence score", result: "MAPE: 21.83%", insight: "Specialist override gave no gain. Global weighted model is simply better for all rows", outcome: "loss", mape: 21.83 },
  ];

  rounds.forEach((r, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 0.3 + col * 2.38;
    const y = 1.3 + row * 2.05;
    const bgColor = r.outcome === "win" ? C.mid : r.outcome === "loss" ? C.red : C.grey;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.2, h: 1.85, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.2, h: 0.4, fill: { color: bgColor }, line: { color: bgColor } });
    s.addText(r.rnd, { x, y, w: 2.2, h: 0.4, fontSize: 9.5, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });

    s.addText("Hypothesis:", { x: x + 0.1, y: y + 0.45, w: 2.0, h: 0.2, fontSize: 8, bold: true, color: C.dark });
    s.addText(r.hypo, { x: x + 0.1, y: y + 0.62, w: 2.0, h: 0.42, fontSize: 8, color: C.grey, lineSpacingMultiple: 1.15 });

    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.1, y: y + 1.07, w: 0.7, h: 0.22, fill: { color: bgColor }, line: { color: bgColor } });
    s.addText(r.result.replace(" ✓", ""), { x: x + 0.1, y: y + 1.07, w: 0.7, h: 0.22, fontSize: 8, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });

    s.addText(r.insight, { x: x + 0.1, y: y + 1.32, w: 2.0, h: 0.42, fontSize: 7.5, color: C.grey, italic: true, lineSpacingMultiple: 1.1 });
  });
}

// ─────────────────────────────────────────────
// SLIDE 6: ROUNDS 8-13 — PUSHING FURTHER
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("CONTINUING EXPERIMENTS — ROUNDS 8 TO 13", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  const rounds2 = [
    { rnd: "R8 Double-Down\nResidual Downweight", hypo: "Layer stronger residual downweighting ON TOP of low-target weighting — combine both signals", result: "21.54%", outcome: "win", insight: "Combination works! Dual-weighting reduces tail errors effectively" },
    { rnd: "R9 Quantile\nObjective", hypo: "Train with quantile (median-regression) objective which is more robust to outliers than MSE", result: "24.22%", outcome: "loss", insight: "Quantile models hurt badly — MAPE optimization needs point estimates not quantiles" },
    { rnd: "R10 Micro-Sweep\nAround R8", hypo: "Fine-tune residual percentile cutoffs (q97/98.5/99.5) and penalty weights in tight grid search", result: "21.53%", outcome: "marginal", insight: "Best config: q1=97%, q2=98.5%, q3=99.3% with penalties 0.70/0.45/0.25" },
    { rnd: "R11 Preprocessing\nVariants", hypo: "Add Winsorization and log-transform of skewed features as post-processing wrapper", result: "21.66%", outcome: "loss", insight: "Original preprocessing is already good. Extra transforms hurt slightly" },
    { rnd: "R12 Tail\nCompression", hypo: "Mean APE > Median APE (7-pt gap) due to tail errors. Compress extreme predictions using quantile confidence intervals", result: "21.46%", outcome: "marginal", insight: "C2 experiment (clip at q95 with α=0.3): small improvement to tail errors" },
    { rnd: "R13 Unified\nLeaderboard", hypo: "Consolidate all 40+ experiments across all rounds into one ranked leaderboard for fair comparison", result: "Best: 21.35%", outcome: "win", insight: "R3_XGB_A emerged as surprisingly strong in unified view. Key insight for Round 14" },
  ];

  rounds2.forEach((r, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.3 + col * 3.2;
    const y = 0.95 + row * 2.2;
    const bgColor = r.outcome === "win" ? C.mid : r.outcome === "loss" ? C.red : C.grey;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 3.0, h: 2.0, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 3.0, h: 0.45, fill: { color: bgColor }, line: { color: bgColor } });
    s.addText(r.rnd, { x, y, w: 3.0, h: 0.45, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });

    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.1, y: y + 0.5, w: 0.85, h: 0.28, fill: { color: bgColor }, line: { color: bgColor } });
    s.addText("MAPE: " + r.result, { x: x + 0.1, y: y + 0.5, w: 0.85, h: 0.28, fontSize: 8.5, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });

    s.addText("Hypothesis: " + r.hypo, { x: x + 0.12, y: y + 0.84, w: 2.76, h: 0.55, fontSize: 8.5, color: C.dark, lineSpacingMultiple: 1.2 });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.12, y: y + 1.42, w: 2.76, h: 0.02, fill: { color: C.lightgrey }, line: { color: C.lightgrey } });
    s.addText("→ " + r.insight, { x: x + 0.12, y: y + 1.49, w: 2.76, h: 0.42, fontSize: 8, color: C.grey, italic: true, lineSpacingMultiple: 1.15 });
  });
}

// ─────────────────────────────────────────────
// SLIDE 7: MAPE COMPARISON CHART
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("MODEL PERFORMANCE — MAPE COMPARISON", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  // Bar chart — selected experiments
  const chartData = [
    {
      name: "MAPE (%)",
      labels: ["KNN", "Linear\nRegression", "Decision\nTree", "Random\nForest", "XGBoost", "CatBoost", "LightGBM\n(Baseline)", "Grid Search\nLGBM", "Voting\nEnsemble", "Low-Target\nWeighted", "Residual\nDownweight", "Final\nVoting"],
      values: [32.9, 28.1, 28.8, 23.9, 22.7, 23.0, 22.3, 22.6, 22.2, 21.5, 21.4, 21.3],
    }
  ];

  s.addChart(pres.charts.BAR, chartData, {
    x: 0.3, y: 0.85, w: 6.4, h: 4.5,
    barDir: "col",
    chartColors: ["0D8A5C", "0D8A5C", "0D8A5C", "1A7A52", "1A6A48", "1A6A48", "2E6B4A", "266040", "4CAF82", "F5A623", "E8902E", "1A3A2A"],
    chartArea: { fill: { color: "FFFFFF" }, roundedCorners: true },
    catAxisLabelColor: "5A6A60",
    valAxisLabelColor: "5A6A60",
    valGridLine: { color: "E2E8F0", size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true,
    dataLabelColor: "1E293B",
    dataLabelFontSize: 8,
    showLegend: false,
    valAxisMinVal: 18,
    valAxisMaxVal: 35,
  });

  // Right panel annotations
  s.addShape(pres.shapes.RECTANGLE, { x: 6.85, y: 0.9, w: 2.85, h: 4.45, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });

  s.addText("KEY TAKEAWAYS", { x: 6.95, y: 1.0, w: 2.65, h: 0.32, fontSize: 11, bold: true, color: C.dark, charSpacing: 1 });

  const takeaways = [
    { num: "1", text: "LightGBM beat all single models right away — became our anchor", color: C.mid },
    { num: "2", text: "Voting ensemble gave slight edge over single LightGBM in all 3 random states", color: C.accent },
    { num: "3", text: "Sample weighting was biggest single improvement (+0.8% MAPE drop)", color: C.gold },
    { num: "4", text: "Residual downweighting added another 0.1% on top", color: C.gold },
    { num: "5", text: "Neural Net (MLP) was terrible — 30.2% MAPE. Deep learning ≠ always better", color: C.red },
  ];

  takeaways.forEach((t, i) => {
    const y = 1.45 + i * 0.68;
    s.addShape(pres.shapes.OVAL, { x: 7.0, y: y + 0.05, w: 0.32, h: 0.32, fill: { color: t.color }, line: { color: t.color } });
    s.addText(t.num, { x: 7.0, y: y + 0.05, w: 0.32, h: 0.32, fontSize: 11, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
    s.addText(t.text, { x: 7.38, y: y, w: 2.2, h: 0.5, fontSize: 9, color: C.text, lineSpacingMultiple: 1.15 });
  });
}

// ─────────────────────────────────────────────
// SLIDE 8: KEY INSIGHT — NON-AGRI INCOME
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("KEY INSIGHT — NON-AGRICULTURAL INCOME MATTERS", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  s.addText("The single biggest behavioral difference we found in the data:", {
    x: 0.35, y: 0.85, w: 9.3, h: 0.32, fontSize: 12, color: C.grey, italic: true
  });

  // Two big comparison boxes
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 1.3, w: 4.3, h: 3.0, fill: { color: C.mid }, line: { color: C.mid }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 1.3, w: 4.3, h: 0.5, fill: { color: C.accent }, line: { color: C.accent } });
  s.addText("Has NON-AGRI Income (72% of farmers)", { x: 0.35, y: 1.3, w: 4.3, h: 0.5, fontSize: 11.5, bold: true, color: C.dark, align: "center", valign: "middle", margin: 0 });
  s.addText("19.8%\nMean APE", { x: 0.35, y: 1.95, w: 4.3, h: 0.95, fontSize: 28, bold: true, color: C.white, align: "center" });
  s.addText([
    { text: "• APE ≤ 10% for 38% of predictions\n", options: {} },
    { text: "• APE ≥ 100% for only 0.93% of predictions\n", options: {} },
    { text: "• Salary/business income gives a strong signal\n", options: {} },
    { text: "• The model can anchor to the non-agri component\n", options: {} },
    { text: "• These farmers have more predictable income", options: {} },
  ], { x: 0.55, y: 3.05, w: 3.9, h: 1.15, fontSize: 10, color: C.lightgrey, lineSpacingMultiple: 1.4 });

  s.addShape(pres.shapes.RECTANGLE, { x: 5.35, y: 1.3, w: 4.3, h: 3.0, fill: { color: C.red }, line: { color: C.red }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.35, y: 1.3, w: 4.3, h: 0.5, fill: { color: "C23333" }, line: { color: "C23333" } });
  s.addText("NO Non-Agri Income (28% of farmers)", { x: 5.35, y: 1.3, w: 4.3, h: 0.5, fontSize: 11.5, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
  s.addText("25.9%\nMean APE", { x: 5.35, y: 1.95, w: 4.3, h: 0.95, fontSize: 28, bold: true, color: C.white, align: "center" });
  s.addText([
    { text: "• APE ≤ 10% for only 32% of predictions\n", options: {} },
    { text: "• APE ≥ 100% for 1.17% of predictions\n", options: {} },
    { text: "• Purely agricultural income is highly variable\n", options: {} },
    { text: "• Weather, crop price, yield all fluctuate\n", options: {} },
    { text: "• Harder segment — the bottleneck of our model", options: {} },
  ], { x: 5.55, y: 3.05, w: 3.9, h: 1.15, fontSize: 10, color: C.lightgrey, lineSpacingMultiple: 1.4 });

  // What we tried
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.45, w: 9.3, h: 0.95, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.45, w: 0.08, h: 0.95, fill: { color: C.gold }, line: { color: C.gold } });
  s.addText("What we tried to fix this:", { x: 0.55, y: 4.5, w: 2.0, h: 0.3, fontSize: 10, bold: true, color: C.gold });
  s.addText("Specialist models (Rounds 5-7) — trained separately on the No-NonAgri segment → FAILED (not enough data)\nDrop+AddBack experiment — drop Non_Agri_Income feature, predict residual, add back → WORSE (25.2% MAPE)\nConclusion: Global weighted model with residual downweighting handles it best", {
    x: 0.55, y: 4.8, w: 9.0, h: 0.52, fontSize: 9, color: C.text, lineSpacingMultiple: 1.3
  });
}

// ─────────────────────────────────────────────
// SLIDE 9: FEATURE IMPORTANCE
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("WHAT THE MODEL FOCUSES ON — FEATURE IMPORTANCE", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  // Top features bar chart
  const features = [
    { name: "Non_Agriculture_Income", val: 4333, pct: 100, group: "direct" },
    { name: "Total_Land_For_Agriculture", val: 3399, pct: 78, group: "direct" },
    { name: "Avg_Disbursement_Amount_Bureau", val: 2211, pct: 51, group: "direct" },
    { name: "Zipcode_median_income", val: 1098, pct: 25, group: "geo" },
    { name: "No_of_Active_Loan_In_Bureau", val: 1064, pct: 25, group: "bureau" },
    { name: "Village_median_income", val: 1053, pct: 24, group: "geo" },
    { name: "KCC Credit Limit Indicators", val: 980, pct: 23, group: "bureau" },
    { name: "Village_vs_State (ratio)", val: 925, pct: 21, group: "engineered" },
    { name: "mat_roof_Metal_GI_Asbestos", val: 918, pct: 21, group: "infra" },
    { name: "Women_15-19_Pregnancy_Rate", val: 854, pct: 20, group: "infra" },
  ];

  const groupColors = { direct: C.accent, geo: C.mid, bureau: C.gold, engineered: "7B68EE", infra: "E08040" };

  features.forEach((f, i) => {
    const y = 0.92 + i * 0.44;
    const barW = f.pct * 0.048;
    const gc = groupColors[f.group];

    s.addText(f.name, { x: 0.35, y: y, w: 3.5, h: 0.38, fontSize: 9, color: C.text, valign: "middle" });
    s.addShape(pres.shapes.RECTANGLE, { x: 3.85, y: y + 0.06, w: barW, h: 0.26, fill: { color: gc }, line: { color: gc } });
    s.addText(f.val.toString(), { x: 3.85 + barW + 0.08, y: y, w: 0.7, h: 0.38, fontSize: 9, bold: true, color: C.text, valign: "middle" });
  });

  // Legend
  const lgItems = [
    { label: "Direct income/wealth signal", color: C.accent },
    { label: "Geographic (location-based)", color: C.mid },
    { label: "Bureau (credit/loans)", color: C.gold },
    { label: "Infrastructure proxy", color: "E08040" },
    { label: "Engineered feature", color: "7B68EE" },
  ];
  lgItems.forEach((lg, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: 6.55, y: 1.05 + i * 0.48, w: 0.22, h: 0.22, fill: { color: lg.color }, line: { color: lg.color } });
    s.addText(lg.label, { x: 6.83, y: 1.0 + i * 0.48, w: 2.8, h: 0.35, fontSize: 9, color: C.text, valign: "middle" });
  });

  // Insight box
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 5.0, w: 9.3, h: 0.45, fill: { color: C.dark }, line: { color: C.dark } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 5.0, w: 0.08, h: 0.45, fill: { color: C.accent }, line: { color: C.accent } });
  s.addText("Top insight: Non-agri income alone has 2× importance of land size. Location (village/zipcode median) matters more than individual credit scores.", {
    x: 0.55, y: 5.04, w: 9.0, h: 0.38, fontSize: 9.5, color: C.white
  });
}

// ─────────────────────────────────────────────
// SLIDE 10: THE FINAL MODEL — VOTING ENSEMBLE
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("THE FINAL MODEL — VOTING ENSEMBLE", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  s.addText("Won in all 3 random states (42, 43, 44) on 80:20 split — the most reliable model", {
    x: 0.35, y: 0.85, w: 9.3, h: 0.32, fontSize: 12, color: C.grey, italic: true
  });

  // Three model cards
  const models = [
    {
      name: "LightGBM #1", params: ["learning_rate: 0.05", "n_estimators: 700", "num_leaves: 63", "objective: regression", "random_state: 42"],
      role: "Primary LightGBM — optimized for regression with balanced capacity"
    },
    {
      name: "CatBoost", params: ["depth: 8", "iterations: 900", "learning_rate: 0.05", "loss_function: RMSE", "random_seed: 42"],
      role: "Diversity model — different algorithm reduces correlated errors"
    },
    {
      name: "LightGBM #2", params: ["learning_rate: 0.03", "n_estimators: 500", "num_leaves: 63", "objective: regression", "random_state: 42"],
      role: "Conservative LightGBM — lower LR + fewer trees = complementary signal"
    },
  ];

  models.forEach((m, i) => {
    const x = 0.35 + i * 3.22;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.32, w: 3.0, h: 2.7, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.32, w: 3.0, h: 0.5, fill: { color: i === 1 ? C.gold : C.mid }, line: { color: i === 1 ? C.gold : C.mid } });
    s.addText(m.name, { x, y: 1.32, w: 3.0, h: 0.5, fontSize: 13, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });

    m.params.forEach((p, pi) => {
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.15, y: 1.96 + pi * 0.27, w: 2.7, h: 0.23, fill: { color: i % 2 === 0 ? C.light : "FFF8E8" }, line: { color: C.lightgrey } });
      s.addText(p, { x: x + 0.2, y: 1.96 + pi * 0.27, w: 2.6, h: 0.23, fontSize: 9, color: C.text, valign: "middle", fontFace: "Consolas" });
    });

    s.addText(m.role, { x: x + 0.1, y: 3.43, w: 2.8, h: 0.5, fontSize: 8.5, color: C.grey, italic: true, lineSpacingMultiple: 1.2 });
  });

  // Arrow + average block
  s.addShape(pres.shapes.RECTANGLE, { x: 1.1, y: 4.18, w: 7.8, h: 0.08, fill: { color: C.lightgrey }, line: { color: C.lightgrey } });
  s.addShape(pres.shapes.OVAL, { x: 4.4, y: 4.08, w: 1.2, h: 0.28, fill: { color: C.accent }, line: { color: C.accent } });
  s.addText("AVERAGE", { x: 4.4, y: 4.08, w: 1.2, h: 0.28, fontSize: 8.5, bold: true, color: C.dark, align: "center", valign: "middle", margin: 0 });

  s.addShape(pres.shapes.RECTANGLE, { x: 2.5, y: 4.42, w: 5.0, h: 1.0, fill: { color: C.dark }, line: { color: C.dark }, shadow: makeShadow() });
  s.addText("Final Prediction = (LGB1 + CatBoost + LGB2) / 3", { x: 2.5, y: 4.52, w: 5.0, h: 0.38, fontSize: 13, bold: true, color: C.accent, align: "center", fontFace: "Consolas" });
  s.addText("MAPE: ~21.3%  (avg across all 3 random states)", { x: 2.5, y: 4.9, w: 5.0, h: 0.38, fontSize: 10, color: C.lightgrey, align: "center" });

  // Why it works
  s.addShape(pres.shapes.RECTANGLE, { x: 7.65, y: 1.32, w: 2.0, h: 3.1, fill: { color: C.light }, line: { color: C.accent }, shadow: makeShadow() });
  s.addText("WHY VOTING\nWORKS", { x: 7.65, y: 1.42, w: 2.0, h: 0.55, fontSize: 10, bold: true, color: C.dark, align: "center" });
  s.addText([
    { text: "Each model makes\ndifferent errors\n\n", options: {} },
    { text: "Averaging cancels\nout individual noise\n\n", options: {} },
    { text: "No single model\noverfits the bias\n\n", options: {} },
    { text: "CatBoost adds\nalgorithmic diversity", options: {} },
  ], { x: 7.75, y: 2.0, w: 1.85, h: 2.2, fontSize: 9, color: C.text, lineSpacingMultiple: 1.4 });
}

// ─────────────────────────────────────────────
// SLIDE 11: FINAL VALIDATION — 3 RANDOM STATES
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("FINAL VALIDATION — 3 RANDOM STATES, ONE WINNER", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  s.addText("We re-ran all top-19 experiments on fresh 80:20 splits with 3 different random states to ensure the winner wasn't just luck", {
    x: 0.35, y: 0.85, w: 9.3, h: 0.38, fontSize: 11, color: C.grey, italic: true
  });

  // Three state tables
  const states = [
    {
      state: "Random State 42",
      top: [
        { name: "E1_VotingTop3", mape: 21.97 },
        { name: "E2_StackingTop3", mape: 22.02 },
        { name: "R2_S5 (Weighted)", mape: 22.09 },
        { name: "X1_LGB_Strong", mape: 22.13 },
        { name: "G2_CatBoost_Grid", mape: 22.13 },
      ]
    },
    {
      state: "Random State 43",
      top: [
        { name: "E1_VotingTop3", mape: 21.25 },
        { name: "E2_StackingTop3", mape: 21.29 },
        { name: "B3_LightGBM", mape: 21.33 },
        { name: "G2_CatBoost_Grid", mape: 21.42 },
        { name: "I1_Low-Target XGB", mape: 21.43 },
      ]
    },
    {
      state: "Random State 44",
      top: [
        { name: "E1_VotingTop3", mape: 21.28 },
        { name: "E2_StackingTop3", mape: 21.31 },
        { name: "B3_LightGBM", mape: 21.33 },
        { name: "R3_LGB_B", mape: 21.39 },
        { name: "X1_LGB_Strong", mape: 21.39 },
      ]
    },
  ];

  states.forEach((st, si) => {
    const x = 0.35 + si * 3.2;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.42, w: 3.0, h: 3.35, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.42, w: 3.0, h: 0.45, fill: { color: C.mid }, line: { color: C.mid } });
    s.addText(st.state, { x, y: 1.42, w: 3.0, h: 0.45, fontSize: 12, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });

    st.top.forEach((m, mi) => {
      const ry = 1.98 + mi * 0.56;
      const isWinner = mi === 0;
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.12, y: ry, w: 2.76, h: 0.48, fill: { color: isWinner ? C.light : C.offwhite }, line: { color: isWinner ? C.accent : C.lightgrey } });
      if (isWinner) {
        s.addShape(pres.shapes.RECTANGLE, { x: x + 0.12, y: ry, w: 0.06, h: 0.48, fill: { color: C.accent }, line: { color: C.accent } });
      }
      s.addText(m.name, { x: x + 0.24, y: ry + 0.03, w: 1.9, h: 0.22, fontSize: 8.5, bold: isWinner, color: isWinner ? C.dark : C.grey });
      s.addText(m.mape.toFixed(2) + "%", { x: x + 2.1, y: ry + 0.03, w: 0.68, h: 0.25, fontSize: 10, bold: isWinner, color: isWinner ? C.mid : C.grey, align: "right" });
    });
  });

  // Winner announcement
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.9, w: 9.3, h: 0.55, fill: { color: C.dark }, line: { color: C.dark }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.9, w: 0.08, h: 0.55, fill: { color: C.gold }, line: { color: C.gold } });
  s.addText("🏆  E1_VotingTop3 won #1 in ALL THREE random states — confirming it's robust, not lucky", {
    x: 0.55, y: 4.9, w: 9.0, h: 0.55, fontSize: 12, bold: true, color: C.gold, valign: "middle"
  });
}

// ─────────────────────────────────────────────
// SLIDE 12: CHALLENGES WE FACED
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("CHALLENGES WE FACED & HOW WE SOLVED THEM", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  const challenges = [
    {
      num: "01",
      title: "Messy Column Names",
      problem: "Dataset had inconsistently named columns — spaces, special chars, different casings across train/test",
      solution: "Built a fuzzy column resolver that normalizes all names and matches by token similarity",
      outcome: "Robust pipeline that handles any column naming convention"
    },
    {
      num: "02",
      title: "MAPE Favors Low-Income Rows",
      problem: "MAPE = |error|/|actual|. A ₹100 error on a ₹500 income = 20%, but same error on ₹50,000 = 0.2%. Low-income farmers dominate the metric",
      solution: "Sample weighting: give 1.9x weight to bottom 25th percentile, 1.3x to 25th-50th percentile in training",
      outcome: "MAPE dropped from 22.3% → 21.5% (our biggest gain)"
    },
    {
      num: "03",
      title: "Heavy-Tail Outliers",
      problem: "~1% of training rows had absolute residuals at p99+ — these distorted the loss function and pulled predictions",
      solution: "Residual-aware downweighting: fit base model, measure train-set residuals, reduce weight of rows with extreme residuals",
      outcome: "R4_O3 gave MAPE of 21.41% — second biggest improvement"
    },
    {
      num: "04",
      title: "Segment Heterogeneity",
      problem: "28% of farmers with no non-agri income had 6% worse MAPE than farmers with non-agri income. Looked like a fixable problem",
      solution: "Tried specialist models (Rounds 5-7), drop+addback experiments, risk-gated overrides — ALL failed",
      outcome: "Key learning: lack of non-agri income creates irreducible noise — global model handles it better than segment splits"
    },
    {
      num: "05",
      title: "Feature Name Sanitization for LightGBM",
      problem: "LightGBM rejects feature names with special characters (brackets, slashes, dashes) — crashes training",
      solution: "Custom sanitize_feature_names() function that replaces all non-alphanumeric chars with underscores and deduplicates",
      outcome: "Clean, reproducible feature matrix that works across all model families"
    },
    {
      num: "06",
      title: "Mean vs Median APE Gap",
      problem: "Mean APE was 7 points higher than Median APE — indicating heavy-tail errors inflating the metric",
      solution: "Round 12 tail compression experiments: clip predictions at q95 with α factor, reducing extreme deviations",
      outcome: "Gap reduced from 7.06 to 6.96, slight MAPE improvement to 21.46%"
    },
  ];

  challenges.forEach((c, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.35 + col * 4.85;
    const y = 0.9 + row * 1.55;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.6, h: 1.4, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });

    // Number badge
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.48, h: 1.4, fill: { color: C.dark }, line: { color: C.dark } });
    s.addText(c.num, { x, y, w: 0.48, h: 1.4, fontSize: 14, bold: true, color: C.accent, align: "center", valign: "middle", margin: 0 });

    s.addText(c.title, { x: x + 0.58, y: y + 0.06, w: 3.95, h: 0.28, fontSize: 10, bold: true, color: C.dark });

    s.addShape(pres.shapes.OVAL, { x: x + 0.58, y: y + 0.38, w: 0.32, h: 0.18, fill: { color: C.red }, line: { color: C.red } });
    s.addText("✗", { x: x + 0.58, y: y + 0.36, w: 0.32, h: 0.2, fontSize: 9, color: C.white, align: "center", valign: "middle", margin: 0 });
    s.addText(c.problem, { x: x + 0.96, y: y + 0.36, w: 3.56, h: 0.32, fontSize: 8, color: C.grey, lineSpacingMultiple: 1.1 });

    s.addShape(pres.shapes.OVAL, { x: x + 0.58, y: y + 0.72, w: 0.32, h: 0.18, fill: { color: C.mid }, line: { color: C.mid } });
    s.addText("✓", { x: x + 0.58, y: y + 0.70, w: 0.32, h: 0.2, fontSize: 9, color: C.white, align: "center", valign: "middle", margin: 0 });
    s.addText(c.solution, { x: x + 0.96, y: y + 0.72, w: 3.56, h: 0.32, fontSize: 8, color: C.text, lineSpacingMultiple: 1.1 });

    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.58, y: y + 1.09, w: 3.95, h: 0.25, fill: { color: C.light }, line: { color: C.accent } });
    s.addText("→ " + c.outcome, { x: x + 0.65, y: y + 1.09, w: 3.85, h: 0.25, fontSize: 7.5, color: C.mid, bold: true, valign: "middle" });
  });
}

// ─────────────────────────────────────────────
// SLIDE 13: APE DISTRIBUTION ANALYSIS
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("HOW GOOD ARE OUR PREDICTIONS? — APE DISTRIBUTION", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  s.addText("APE = Absolute Percentage Error per row. This shows HOW WRONG the model is and HOW OFTEN:", {
    x: 0.35, y: 0.85, w: 9.3, h: 0.32, fontSize: 11, color: C.grey, italic: true
  });

  // APE bin bar chart
  const apeData = [
    { bin: "0-5%", pct: 19.8, color: "2E6B4A", label: "Very accurate" },
    { bin: "5-10%", pct: 18.1, color: "3A8A5E", label: "Good" },
    { bin: "10-20%", pct: 23.2, color: "4CAF82", label: "Acceptable" },
    { bin: "20-50%", pct: 30.5, color: "F5A623", label: "Off" },
    { bin: "50-100%", pct: 7.1, color: "E08040", label: "High error" },
    { bin: "100%+", pct: 1.3, color: C.red, label: "Very high" },
  ];

  const barMaxW = 4.0;
  apeData.forEach((d, i) => {
    const y = 1.35 + i * 0.62;
    s.addText(d.bin, { x: 0.35, y, w: 1.0, h: 0.5, fontSize: 12, bold: true, color: C.dark, valign: "middle" });
    s.addShape(pres.shapes.RECTANGLE, { x: 1.45, y: y + 0.1, w: d.pct / 100 * barMaxW, h: 0.32, fill: { color: d.color }, line: { color: d.color } });
    s.addText(`${d.pct}%`, { x: 1.45 + d.pct / 100 * barMaxW + 0.1, y: y + 0.08, w: 0.6, h: 0.35, fontSize: 11, bold: true, color: d.color, valign: "middle" });
    s.addText(d.label, { x: 6.1, y: y + 0.08, w: 1.5, h: 0.35, fontSize: 9, color: C.grey, italic: true, valign: "middle" });
  });

  // Key stats boxes
  const kstats = [
    { val: "37.9%", label: "APE ≤ 10%\n(Excellent predictions)" },
    { val: "61.1%", label: "APE ≤ 20%\n(Good or better)" },
    { val: "1.3%", label: "APE ≥ 100%\n(Very wrong — rare)" },
    { val: "~14.7%", label: "Median APE\n(Typical error)" },
  ];
  kstats.forEach((k, i) => {
    const x = 7.0 + (i % 2) * 1.5;
    const y = 1.35 + Math.floor(i / 2) * 1.6;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 1.4, h: 1.45, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 1.4, h: 0.08, fill: { color: C.accent }, line: { color: C.accent } });
    s.addText(k.val, { x, y: y + 0.15, w: 1.4, h: 0.6, fontSize: 22, bold: true, color: C.dark, align: "center" });
    s.addText(k.label, { x, y: y + 0.78, w: 1.4, h: 0.55, fontSize: 8, color: C.grey, align: "center", lineSpacingMultiple: 1.3 });
  });

  // What this means
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 5.1, w: 9.3, h: 0.38, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("Reading this: For a farmer who actually earns ₹5,00,000/year, our model is within ₹25,000 (±5%) for ~20% of farmers, within ₹1,00,000 (±20%) for ~61%", {
    x: 0.5, y: 5.1, w: 9.0, h: 0.38, fontSize: 9, color: C.lightgrey, valign: "middle"
  });
}

// ─────────────────────────────────────────────
// SLIDE 14: METRICS SUMMARY
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offwhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.75, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("CUSTOM METRICS & ADDITIONAL EVALUATION", { x: 0.35, y: 0, w: 9.3, h: 0.75, fontSize: 18, bold: true, color: C.white, valign: "middle", charSpacing: 2 });

  // MAPE explanation
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 0.9, w: 4.4, h: 3.0, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 0.9, w: 4.4, h: 0.42, fill: { color: C.mid }, line: { color: C.mid } });
  s.addText("PRIMARY METRIC: MAPE", { x: 0.35, y: 0.9, w: 4.4, h: 0.42, fontSize: 12, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
  s.addText("Formula: Mean(|y_true - y_pred| / |y_true|) × 100", {
    x: 0.55, y: 1.4, w: 4.0, h: 0.35, fontSize: 9.5, color: C.text, fontFace: "Consolas"
  });
  s.addText([
    { text: "Why MAPE?\n", options: { bold: true } },
    { text: "• Percentage-based: fair across all income levels\n", options: {} },
    { text: "• Easy to interpret: '21% off on average'\n", options: {} },
    { text: "• Industry standard for financial forecasting\n\n", options: {} },
    { text: "Why it's hard:\n", options: { bold: true } },
    { text: "• Heavily penalizes errors on low-income rows\n", options: {} },
    { text: "• Infinite if actual = 0\n", options: {} },
    { text: "• Biased toward conservative predictions", options: {} },
  ], { x: 0.55, y: 1.82, w: 4.0, h: 1.95, fontSize: 9.5, color: C.text, lineSpacingMultiple: 1.35 });

  // Additional metrics
  s.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 0.9, w: 4.65, h: 3.0, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 0.9, w: 4.65, h: 0.42, fill: { color: C.accent }, line: { color: C.accent } });
  s.addText("ADDITIONAL METRICS WE TRACKED", { x: 5.0, y: 0.9, w: 4.65, h: 0.42, fontSize: 12, bold: true, color: C.dark, align: "center", valign: "middle", margin: 0 });

  const metrics = [
    { name: "Median APE", val: "~14.7%", desc: "50th percentile error — less affected by outliers than mean" },
    { name: "P90 APE", val: "~44.6%", desc: "90% of predictions are within 44.6% error" },
    { name: "P95 APE", val: "~57.8%", desc: "95th percentile — our 'worst-case typical' error" },
    { name: "APE ≤ 10% Rate", val: "37.9%", desc: "Fraction of predictions with very low error" },
    { name: "APE ≥ 100% Rate", val: "1.3%", desc: "Fraction of predictions that are way off" },
    { name: "Mean-Median Gap", val: "6.9 pts", desc: "Measures skewness of error distribution" },
  ];

  metrics.forEach((m, i) => {
    const y = 1.42 + i * 0.39;
    s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y, w: 4.45, h: 0.34, fill: { color: i % 2 === 0 ? C.light : C.white }, line: { color: C.lightgrey } });
    s.addText(m.name, { x: 5.18, y: y + 0.04, w: 1.4, h: 0.25, fontSize: 8.5, bold: true, color: C.dark });
    s.addText(m.val, { x: 6.5, y: y + 0.04, w: 0.75, h: 0.25, fontSize: 9, bold: true, color: C.mid, align: "center" });
    s.addText(m.desc, { x: 7.3, y: y + 0.04, w: 2.15, h: 0.25, fontSize: 7.5, color: C.grey });
  });

  // RMSE / R2 mention
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.05, w: 9.3, h: 1.3, fill: { color: C.white }, line: { color: C.lightgrey }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.05, w: 0.08, h: 1.3, fill: { color: C.gold }, line: { color: C.gold } });
  s.addText("OTHER REGRESSION METRICS (Log-space)", { x: 0.55, y: 4.1, w: 4.0, h: 0.3, fontSize: 10, bold: true, color: C.gold, charSpacing: 1 });

  const rmseMetrics = [
    ["Training target", "log1p(income) — log transformation to reduce skewness of farmer income"],
    ["Prediction", "expm1(model_output) — inverse transform back to ₹ scale for MAPE calculation"],
    ["Why log transform?", "Income is right-skewed (a few farmers earn crores). Log makes it Gaussian-like, easier for trees"],
  ];
  rmseMetrics.forEach((m, i) => {
    s.addText(m[0] + ":", { x: 0.55, y: 4.44 + i * 0.3, w: 1.6, h: 0.28, fontSize: 8.5, bold: true, color: C.dark });
    s.addText(m[1], { x: 2.2, y: 4.44 + i * 0.3, w: 7.2, h: 0.28, fontSize: 8.5, color: C.grey });
  });
}

// ─────────────────────────────────────────────
// SLIDE 15: CONCLUSION
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.dark };

  s.addShape(pres.shapes.OVAL, { x: -1, y: -1, w: 7, h: 7, fill: { color: C.mid, transparency: 80 }, line: { color: C.mid, transparency: 80 } });
  s.addShape(pres.shapes.OVAL, { x: 6.5, y: 2.5, w: 5, h: 5, fill: { color: C.accent, transparency: 88 }, line: { color: C.accent, transparency: 88 } });

  s.addText("SUMMARY", { x: 0.5, y: 0.5, w: 2, h: 0.4, fontSize: 11, bold: true, color: C.accent, charSpacing: 3 });
  s.addText("What We Built", { x: 0.5, y: 0.95, w: 7, h: 0.85, fontSize: 38, bold: true, color: C.white, fontFace: "Calibri" });

  const bullets = [
    { icon: "🌾", text: "Built a full end-to-end ML pipeline for farmer income prediction" },
    { icon: "🔬", text: "Ran 14 rounds of experiments — tested 40+ model configurations systematically" },
    { icon: "📊", text: "Final model: Voting Ensemble (LGBM + CatBoost + LGBM) — ~21.3% MAPE" },
    { icon: "⚖️", text: "Key innovation: sample weighting to handle MAPE's bias toward low-income rows" },
    { icon: "🎯", text: "Won #1 in all 3 random states on 80:20 validation — statistically robust" },
  ];

  bullets.forEach((b, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.98 + i * 0.62, w: 8.5, h: 0.52, fill: { color: C.mid, transparency: 30 }, line: { color: C.accent, transparency: 60 } });
    s.addText(b.icon + "  " + b.text, { x: 0.7, y: 2.0 + i * 0.62, w: 8.2, h: 0.48, fontSize: 12, color: C.white, valign: "middle" });
  });

  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 5.12, w: 8.5, h: 0.38, fill: { color: C.accent, transparency: 15 }, line: { color: C.accent } });
  s.addText("Thank You — Team 4 | KDAG Intra Hackathon '26", {
    x: 0.5, y: 5.12, w: 8.5, h: 0.38, fontSize: 12, bold: true, color: C.dark, align: "center", valign: "middle", margin: 0
  });
}

pres.writeFile({ fileName: "Team-4-Presentation.pptx" })
  .then(() => console.log("DONE"))
  .catch(e => { console.error(e); process.exit(1); });
}
// ...existing code...