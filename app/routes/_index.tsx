import { json, type ActionFunctionArgs, type LoaderFunctionArgs } from "@remix-run/node";
import { useActionData, useLoaderData } from "@remix-run/react";

import { WorkflowForm } from "../components/workflow-form";
import { WorkflowSuccess } from "../components/workflow-success";
import {
  normalizeWorkflowFormPayload,
  type WorkflowStep
} from "../models/workflow-session";
import {
  completeWorkflowSession,
  createWorkflowSession,
  ensureDefaultWorkflowDefinition,
  getLatestWorkflowSession,
  markUnsupportedWorkflowSession,
  saveWorkflowSession
} from "../services/workflow-session.server";
import { validateWorkflowPrerequisites } from "../validators/workflow-prerequisites";

const DEMO_USER_KEY = "demo-user";
const BASELINE_DURATION_MS = 90_000;

export function loader(_args: LoaderFunctionArgs) {
  const workflowDefinition = ensureDefaultWorkflowDefinition();
  const session = getLatestWorkflowSession(DEMO_USER_KEY, workflowDefinition.id);

  return json({
    workflowDefinition,
    session,
    baselineDurationMs: BASELINE_DURATION_MS,
    feedbackMessage: session
      ? "A resumable draft was found for this workflow. Update any field to keep it current."
      : "Start filling in the workflow and your draft will save automatically."
  });
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const intent = String(formData.get("intent") || "autosave");
  const currentStep = String(formData.get("currentStep") || "details") as WorkflowStep;
  const payload = normalizeWorkflowFormPayload({
    sessionTitle: formData.get("sessionTitle"),
    location: formData.get("location"),
    forecastWindow: formData.get("forecastWindow"),
    primaryGoal: formData.get("primaryGoal"),
    planningNotes: formData.get("planningNotes"),
    backupPlan: formData.get("backupPlan")
  });

  let sessionId = String(formData.get("sessionId") || "");

  if (!sessionId) {
    sessionId = createWorkflowSession(DEMO_USER_KEY, ensureDefaultWorkflowDefinition().id).id;
  }

  if (intent === "complete") {
    const prerequisiteFailure = validateWorkflowPrerequisites(payload);

    if (prerequisiteFailure) {
      const unsupported = markUnsupportedWorkflowSession(
        sessionId,
        currentStep,
        payload,
        prerequisiteFailure.message,
        prerequisiteFailure.nextActionLabel,
        prerequisiteFailure.nextActionTarget
      );

      return json({
        benchmarkSummary: null,
        completedSession: null,
        error: unsupported ? null : "Session not found.",
        feedback: unsupported?.feedback || null,
        session: unsupported?.session || null
      });
    }

    const completed = completeWorkflowSession(
      sessionId,
      currentStep,
      payload,
      BASELINE_DURATION_MS
    );

    if (!completed) {
      return json(
        {
          benchmarkSummary: null,
          completedSession: null,
          error: "Session not found.",
          feedback: null,
          session: null
        },
        { status: 404 }
      );
    }

    return json({
      benchmarkSummary: completed.benchmarkSummary,
      completedSession: completed.session,
      error: null,
      feedback: completed.feedback,
      session: completed.session
    });
  }

  const autosaved = saveWorkflowSession(sessionId, currentStep, payload);

  if (!autosaved) {
    return json(
      {
        benchmarkSummary: null,
        completedSession: null,
        error: "Session not found.",
        feedback: null,
        session: null
      },
      { status: 404 }
    );
  }

  return json({
    benchmarkSummary: null,
    completedSession: null,
    error: null,
    feedback: autosaved.feedback,
    session: autosaved.session
  });
}

export default function IndexRoute() {
  const loaderData = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem"
      }}
    >
      {actionData?.completedSession && actionData.benchmarkSummary ? (
        <WorkflowSuccess
          benchmarkSummary={actionData.benchmarkSummary}
          message={actionData.feedback?.message || "Workflow completed successfully."}
        />
      ) : (
        <div style={{ width: "min(70rem, 100%)", display: "grid", gap: "1rem" }}>
          <section
            style={{
              background: "rgba(255, 255, 255, 0.92)",
              borderRadius: "20px",
              border: "1px solid rgba(16, 32, 56, 0.08)",
              padding: "1.1rem 1.25rem",
              color: "#324a6d"
            }}
          >
            Need the reviewer-facing overview first? Visit <a href="/change-summary">the scope summary</a>{" "}
            to compare intended, unchanged, and out-of-scope behavior before walking through the workflow.
          </section>
          <WorkflowForm
            feedback={actionData?.feedback}
            initialSession={actionData?.session || loaderData.session}
            initialStatusMessage={loaderData.feedbackMessage}
            scopeSummary={loaderData.workflowDefinition.scopeSummary}
            workflowName={loaderData.workflowDefinition.name}
            targetTimeReductionPercent={loaderData.workflowDefinition.targetTimeReductionPercent}
          />
        </div>
      )}
    </main>
  );
}

