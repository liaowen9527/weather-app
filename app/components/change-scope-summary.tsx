import type { ChangeScopeViewModel } from "../models/change-scope.server";

const tones = {
  excluded: {
    background: "#fff6ef",
    border: "rgba(176, 92, 27, 0.18)",
    text: "#9a4f12"
  },
  intended: {
    background: "#f0f8f2",
    border: "rgba(47, 125, 79, 0.18)",
    text: "#236542"
  },
  unchanged: {
    background: "#f4f7fb",
    border: "rgba(16, 32, 56, 0.08)",
    text: "#4e6a96"
  }
};

export function ChangeScopeSummary({ model }: { model: ChangeScopeViewModel }) {
  return (
    <section
      style={{
        width: "min(70rem, 100%)",
        background: "#ffffff",
        borderRadius: "24px",
        border: "1px solid rgba(16, 32, 56, 0.08)",
        boxShadow: "0 20px 48px rgba(16, 32, 56, 0.12)",
        padding: "2rem"
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: "0.875rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#4e6a96"
        }}
      >
        Change Scope Summary
      </p>
      <h1 style={{ margin: "0.75rem 0 0.5rem", fontSize: "2.5rem", lineHeight: 1.1 }}>
        Intended, unchanged, and excluded behavior at a glance.
      </h1>
      <p style={{ marginTop: 0, color: "#324a6d", lineHeight: 1.7 }}>{model.summary}</p>
      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(18rem, 1fr))"
        }}
      >
        {model.items.map((item) => {
          const tone = tones[item.status];

          return (
            <article
              key={`${item.status}-${item.detail}`}
              style={{
                padding: "1.25rem",
                borderRadius: "20px",
                background: tone.background,
                border: `1px solid ${tone.border}`
              }}
            >
              <p style={{ margin: 0, color: tone.text, fontSize: "0.875rem" }}>{item.label}</p>
              <strong style={{ display: "block", marginTop: "0.45rem", fontSize: "1.05rem" }}>
                {item.detail}
              </strong>
            </article>
          );
        })}
      </div>
    </section>
  );
}
