type WorkflowSuccessProps = {
  benchmarkSummary: {
    baselineDurationMs: number;
    currentDurationMs: number;
    improvementPercent: number;
    targetMet: boolean;
  };
  message: string;
};

function formatDuration(durationMs: number) {
  return `${Math.max(1, Math.round(durationMs / 1000))}s`;
}

export function WorkflowSuccess({ benchmarkSummary, message }: WorkflowSuccessProps) {
  return (
    <section
      style={{
        width: "min(52rem, 100%)",
        background: "#ffffff",
        borderRadius: "24px",
        border: "1px solid rgba(16, 32, 56, 0.08)",
        boxShadow: "0 20px 48px rgba(16, 32, 56, 0.12)",
        padding: "3rem"
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: "0.875rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#2f7d4f"
        }}
      >
        Workflow Complete
      </p>
      <h2 style={{ margin: "0.75rem 0 1rem", fontSize: "2.5rem", lineHeight: 1.1 }}>
        {message}
      </h2>
      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))"
        }}
      >
        <MetricCard label="Baseline" value={formatDuration(benchmarkSummary.baselineDurationMs)} />
        <MetricCard label="Current" value={formatDuration(benchmarkSummary.currentDurationMs)} />
        <MetricCard
          label="Improvement"
          value={`${benchmarkSummary.improvementPercent.toFixed(1)}%`}
        />
      </div>
      <p style={{ marginTop: "1.5rem", color: "#324a6d", lineHeight: 1.7 }}>
        {benchmarkSummary.targetMet
          ? "The MVP target is met. This completion is at least 20% faster than the baseline workflow."
          : "The workflow completed successfully, but it has not yet met the 20% improvement target."}
      </p>
      <a
        href="/"
        style={{
          display: "inline-flex",
          marginTop: "1rem",
          borderRadius: "999px",
          background: "#102038",
          color: "#ffffff",
          padding: "0.85rem 1.4rem",
          textDecoration: "none"
        }}
      >
        Start another brief
      </a>
    </section>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <article
      style={{
        padding: "1rem 1.25rem",
        borderRadius: "18px",
        background: "#f4f7fb",
        border: "1px solid rgba(16, 32, 56, 0.08)"
      }}
    >
      <p style={{ margin: 0, fontSize: "0.875rem", color: "#5f7597" }}>{label}</p>
      <strong style={{ display: "block", marginTop: "0.35rem", fontSize: "1.75rem" }}>
        {value}
      </strong>
    </article>
  );
}
