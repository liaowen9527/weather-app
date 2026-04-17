import { Form, useFetcher } from "@remix-run/react";
import { useDeferredValue, useEffect, useRef, useState } from "react";

import { WorkflowFeedback } from "./workflow-feedback";
import {
  defaultWorkflowFormPayload,
  normalizeWorkflowFormPayload,
  workflowSteps,
  type WorkflowFormPayload,
  type WorkflowSessionSnapshot,
  type WorkflowStep
} from "../models/workflow-session";

type WorkflowFormProps = {
  initialSession: WorkflowSessionSnapshot | null;
  initialStatusMessage?: string;
  feedback?: {
    message: string;
    nextActionLabel?: string;
    nextActionTarget?: string;
    state?: "resumable" | "success" | "failure" | "unavailable";
  } | null;
  scopeSummary: string;
  workflowName: string;
  targetTimeReductionPercent: number;
};

type AutosaveResponse = {
  feedback?: {
    message: string;
  };
  session?: WorkflowSessionSnapshot;
};

export function WorkflowForm({
  feedback,
  initialSession,
  initialStatusMessage,
  scopeSummary,
  workflowName,
  targetTimeReductionPercent
}: WorkflowFormProps) {
  const autosaveFetcher = useFetcher<AutosaveResponse>();
  const formRef = useRef<HTMLFormElement>(null);
  const lastAutosavedSnapshotRef = useRef(
    JSON.stringify({
      currentStep: initialSession?.currentStep ?? workflowSteps[0],
      ...(initialSession?.progressPayload ?? defaultWorkflowFormPayload)
    })
  );
  const [sessionId, setSessionId] = useState(initialSession?.id ?? "");
  const [currentStep, setCurrentStep] = useState<WorkflowStep>(
    initialSession?.currentStep ?? workflowSteps[0]
  );
  const [values, setValues] = useState<WorkflowFormPayload>(
    initialSession?.progressPayload ?? defaultWorkflowFormPayload
  );
  const [hasUserEdited, setHasUserEdited] = useState(false);
  const deferredValues = useDeferredValue(values);

  useEffect(() => {
    if (!autosaveFetcher.data?.session) {
      return;
    }

    lastAutosavedSnapshotRef.current = JSON.stringify({
      currentStep: autosaveFetcher.data.session.currentStep,
      ...normalizeWorkflowFormPayload(autosaveFetcher.data.session.progressPayload)
    });
    setSessionId(autosaveFetcher.data.session.id);
    setCurrentStep(autosaveFetcher.data.session.currentStep);
    setHasUserEdited(false);
  }, [autosaveFetcher.data]);

  useEffect(() => {
    if (!hasUserEdited || !formRef.current) {
      return;
    }

    const currentSnapshot = JSON.stringify({
      currentStep,
      ...deferredValues
    });

    if (currentSnapshot === lastAutosavedSnapshotRef.current) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const formData = new FormData(formRef.current!);
      formData.set("intent", "autosave");
      autosaveFetcher.submit(formData, { method: "post" });
    }, 700);

    return () => window.clearTimeout(timeoutId);
  }, [autosaveFetcher, currentStep, deferredValues, hasUserEdited, sessionId]);

  function updateField<K extends keyof WorkflowFormPayload>(field: K, nextValue: WorkflowFormPayload[K]) {
    setValues((previous) => ({
      ...previous,
      [field]: nextValue
    }));
    setHasUserEdited(true);
  }

  const statusMessage =
    autosaveFetcher.state !== "idle"
      ? "Saving draft..."
      : autosaveFetcher.data?.feedback?.message ||
        feedback?.message ||
        initialStatusMessage ||
        "Changes save automatically.";

  return (
    <section
      style={{
        width: "min(70rem, 100%)",
        display: "grid",
        gap: "1.5rem",
        gridTemplateColumns: "minmax(0, 1.7fr) minmax(18rem, 0.9fr)"
      }}
    >
      <Form
        method="post"
        ref={formRef}
        style={{
          background: "#ffffff",
          borderRadius: "24px",
          border: "1px solid rgba(16, 32, 56, 0.08)",
          boxShadow: "0 20px 48px rgba(16, 32, 56, 0.12)",
          padding: "2rem"
        }}
      >
        <input type="hidden" name="sessionId" value={sessionId} />
        <input type="hidden" name="currentStep" value={currentStep} />
        {Object.entries(values).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}

        <p
          style={{
            margin: 0,
            fontSize: "0.875rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#4e6a96"
          }}
        >
          MVP Workflow
        </p>
        <h2 style={{ margin: "0.75rem 0 0.5rem", fontSize: "2.25rem", lineHeight: 1.1 }}>
          {workflowName}
        </h2>
        <p style={{ marginTop: 0, color: "#324a6d", lineHeight: 1.7 }}>{scopeSummary}</p>

        {feedback?.message && feedback.state !== "success" ? (
          <div style={{ marginBottom: "1.5rem" }}>
            <WorkflowFeedback
              message={feedback.message}
              nextActionLabel={feedback.nextActionLabel}
              nextActionTarget={feedback.nextActionTarget}
              tone={feedback.state === "unavailable" ? "unavailable" : "resumable"}
            />
          </div>
        ) : null}

        <nav
          aria-label="Workflow steps"
          style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1.5rem" }}
        >
          {workflowSteps.map((step, index) => {
            const active = step === currentStep;

            return (
              <button
                key={step}
                type="button"
                onClick={() => {
                  setCurrentStep(step);
                  setHasUserEdited(true);
                }}
                style={{
                  borderRadius: "999px",
                  border: active ? "none" : "1px solid rgba(16, 32, 56, 0.12)",
                  background: active ? "#102038" : "#f4f7fb",
                  color: active ? "#ffffff" : "#102038",
                  padding: "0.7rem 1rem",
                  cursor: "pointer"
                }}
              >
                {index + 1}. {step}
              </button>
            );
          })}
        </nav>

        <div style={{ display: "grid", gap: "1rem" }}>
          <Field label="Brief title">
            <input
              value={values.sessionTitle}
              onChange={(event) => updateField("sessionTitle", event.target.value)}
              style={inputStyle}
            />
          </Field>
          <Field label="Location">
            <input
              value={values.location}
              onChange={(event) => updateField("location", event.target.value)}
              placeholder="Seattle, WA"
              style={inputStyle}
            />
          </Field>
          <Field label="Forecast window">
            <input
              value={values.forecastWindow}
              onChange={(event) => updateField("forecastWindow", event.target.value)}
              placeholder="Today 2pm - 8pm"
              style={inputStyle}
            />
          </Field>
          <Field label="Primary goal">
            <input
              value={values.primaryGoal}
              onChange={(event) => updateField("primaryGoal", event.target.value)}
              placeholder="Pick the safest time for a commute and evening walk"
              style={inputStyle}
            />
          </Field>
          <Field label="Planning notes">
            <textarea
              value={values.planningNotes}
              onChange={(event) => updateField("planningNotes", event.target.value)}
              rows={4}
              style={textareaStyle}
            />
          </Field>
          <Field label="Backup plan">
            <textarea
              value={values.backupPlan}
              onChange={(event) => updateField("backupPlan", event.target.value)}
              rows={3}
              style={textareaStyle}
            />
          </Field>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            marginTop: "1.5rem"
          }}
        >
          <p style={{ margin: 0, color: "#4e6a96" }}>{statusMessage}</p>
          <button
            type="submit"
            name="intent"
            value="complete"
            style={{
              border: "none",
              borderRadius: "999px",
              background: "#102038",
              color: "#ffffff",
              padding: "0.85rem 1.4rem",
              cursor: "pointer"
            }}
          >
            Complete workflow
          </button>
        </div>
      </Form>

      <aside
        style={{
          background: "rgba(255, 255, 255, 0.92)",
          borderRadius: "24px",
          border: "1px solid rgba(16, 32, 56, 0.08)",
          boxShadow: "0 20px 48px rgba(16, 32, 56, 0.12)",
          padding: "2rem"
        }}
      >
        <h3 style={{ marginTop: 0, fontSize: "1.2rem" }}>Review snapshot</h3>
        <SummaryRow label="Location" value={values.location || "Not set"} />
        <SummaryRow label="Window" value={values.forecastWindow || "Not set"} />
        <SummaryRow label="Goal" value={values.primaryGoal || "Not set"} />
        <SummaryRow label="Current step" value={currentStep} />
        <SummaryRow label="Target" value={`${targetTimeReductionPercent}% faster than baseline`} />
        <a
          href="/change-summary"
          style={{
            display: "inline-flex",
            marginTop: "1rem",
            color: "#102038",
            textDecoration: "none",
            fontWeight: 600
          }}
        >
          Review workflow scope
        </a>
      </aside>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: "grid", gap: "0.5rem" }}>
      <span style={{ fontWeight: 600 }}>{label}</span>
      {children}
    </label>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: "0.9rem 0", borderBottom: "1px solid rgba(16, 32, 56, 0.08)" }}>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "#5f7597" }}>{label}</p>
      <strong style={{ display: "block", marginTop: "0.2rem" }}>{value}</strong>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  borderRadius: "16px",
  border: "1px solid rgba(16, 32, 56, 0.12)",
  padding: "0.85rem 1rem",
  font: "inherit"
};

const textareaStyle: React.CSSProperties = {
  ...inputStyle,
  resize: "vertical"
};
