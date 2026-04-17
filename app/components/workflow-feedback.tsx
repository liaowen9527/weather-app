type WorkflowFeedbackProps = {
  message: string;
  nextActionLabel?: string;
  nextActionTarget?: string;
  tone: "resumable" | "unavailable";
};

const toneMap = {
  resumable: {
    accent: "#236542",
    background: "#f0f8f2",
    border: "rgba(47, 125, 79, 0.18)",
    title: "Resume ready"
  },
  unavailable: {
    accent: "#9a4f12",
    background: "#fff6ef",
    border: "rgba(176, 92, 27, 0.18)",
    title: "Action needed"
  }
};

export function WorkflowFeedback({
  message,
  nextActionLabel,
  nextActionTarget,
  tone
}: WorkflowFeedbackProps) {
  const style = toneMap[tone];

  return (
    <section
      style={{
        padding: "1rem 1.1rem",
        borderRadius: "18px",
        background: style.background,
        border: `1px solid ${style.border}`
      }}
    >
      <p
        style={{
          margin: 0,
          color: style.accent,
          fontSize: "0.875rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase"
        }}
      >
        {style.title}
      </p>
      <p style={{ margin: "0.5rem 0 0", color: "#324a6d", lineHeight: 1.6 }}>{message}</p>
      {nextActionLabel && nextActionTarget ? (
        <a
          href={nextActionTarget}
          style={{
            display: "inline-flex",
            marginTop: "0.85rem",
            color: "#102038",
            fontWeight: 600,
            textDecoration: "none"
          }}
        >
          {nextActionLabel}
        </a>
      ) : null}
    </section>
  );
}
