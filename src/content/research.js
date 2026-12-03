/**
 * Authorized public research overview.
 * Strictly excludes unpublished quantitative benchmark tables, private datasets,
 * and unapproved collaborator/manuscript details until authorized by the owner.
 */
export const researchStudies = [
  {
    slug: "air-pollution-timeseries-imputation",
    index: "R-01",
    title:
      "Machine Learning & Deep Sequence Architectures for Air-Pollution Time-Series Imputation",
    shortTitle: "Air-Pollution Time-Series Imputation",
    domain: "Environmental Time-Series · Machine Learning · Deep Learning",
    status: "Ongoing Research · Unpublished",
    disclosureLevel: "Methodology & Architecture Overview",
    disclosureNotice:
      "Active research study. Quantitative benchmark tables, station-specific dataset identifiers, co-author attributions, and unpublished model weights are intentionally withheld pending research completion and publication clearance.",
    summary:
      "Investigating how classical machine-learning baselines, Convolutional Neural Networks (CNNs), and Transformer sequence models reconstruct missing observations in noisy multi-variable air-quality sensor streams.",
    objective:
      "Develop and evaluate context-aware imputation pipelines capable of reconstructing both isolated point dropouts and contiguous multi-hour sensor outages in environmental pollutant time series without distorting diurnal peaks or cross-variable correlations.",
    problemStatement:
      "Ground-level air-quality monitoring stations frequently experience power interruptions, calibration downtime, and transmission dropouts. Naive linear or mean interpolation flattens sharp pollution spikes and degrades downstream forecasting and exposure analysis.",
    background:
      "Environmental pollutant telemetry exhibits strong non-stationarity, multi-scale seasonality (rush-hour vs. seasonal cycles), and coupled physical relationships across pollutants and meteorological covariates—requiring models that capture both local temporal gradients and long-range temporal context.",
    modelFamilies: [
      {
        name: "Classical Statistical & ML Baselines",
        role: "Reference Floor & Fast Tabular Imputation",
        detail:
          "Establishes reproducible baselines against temporal interpolation and feature-driven regression over lagged pollutant windows.",
      },
      {
        name: "1D / Temporal Convolutional Networks (CNNs)",
        role: "Local Temporal Motif & Edge Reconstruction",
        detail:
          "Captures short-range temporal gradients and sharp local transitions around missingness boundaries using multi-scale receptive fields.",
      },
      {
        name: "Transformer Self-Attention Encoders",
        role: "Long-Range Temporal & Cross-Channel Context",
        detail:
          "Models global dependencies across extended lookback horizons and correlated environmental channels when contiguous sensor dropouts occur.",
      },
    ],
    pipelineStages: [
      {
        id: "ingest",
        step: "01",
        label: "Multivariate Telemetry Ingestion",
        sublabel: "Pollutant + Temporal Channels",
        detail:
          "Aligns raw multi-channel time-series observations onto uniform timestamps, encoding observed-value binary masks alongside cyclical temporal features.",
      },
      {
        id: "masking",
        step: "02",
        label: "Controlled Missingness Simulation",
        sublabel: "Point & Contiguous Block Masks",
        detail:
          "Applies structured artificial masking protocols over known ground-truth segments (random point dropouts vs. multi-step burst outages) for objective holdout evaluation.",
      },
      {
        id: "models",
        step: "03",
        label: "Sequence Imputation Architectures",
        sublabel: "ML Baselines · CNNs · Transformers",
        detail:
          "Trains and compares local convolutional extractors and attention-based sequence models conditioned on observed context and missingness masks.",
      },
      {
        id: "eval",
        step: "04",
        label: "Reconstruction & Fidelity Evaluation",
        sublabel: "MAE · RMSE · Peak Preservation",
        detail:
          "Evaluates reconstruction error strictly on masked holdout intervals across varying gap lengths, examining stability during high-variance pollution episodes.",
      },
    ],
    evaluationMetrics: [
      {
        metric: "MAE (Mean Absolute Error)",
        purpose:
          "Measures average magnitude of reconstruction deviation across masked holdout timestamps without over-weighting isolated outliers.",
      },
      {
        metric: "RMSE (Root Mean Squared Error)",
        purpose:
          "Penalizes large imputation errors during sudden particulate/pollutant spikes where naive smoothing typically fails.",
      },
      {
        metric: "Gap-Horizon Sensitivity",
        purpose:
          "Evaluates how model accuracy degrades as contiguous sensor dropout duration increases from single-step misses to multi-hour blocks.",
      },
    ],
    limitationsAndScope: [
      "Unpublished experimental metrics and dataset-specific numbers are omitted from public display until formal validation and team sign-off.",
      "Performance across extreme regime shifts (e.g., sudden regional haze events) remains sensitive to historical training coverage and covariate availability.",
    ],
    tags: [
      "Time-Series Imputation",
      "Machine Learning",
      "CNNs",
      "Transformers",
      "Environmental Data",
    ],
  },
];

export function getResearchBySlug(slug) {
  return researchStudies.find((study) => study.slug === slug) || null;
}
