import { json, type ActionFunctionArgs } from "@remix-run/node";

import { normalizeWorkflowFormPayload, type WorkflowStep } from "../models/workflow-session";
import {
  completeWorkflowSession,
  markUnsupportedWorkflowSession
} from "../services/workflow-session.server";
import { validateWorkflowPrerequisites } from "../validators/workflow-prerequisites";

const BASELINE_DURATION_MS = 90_000;

export async function action({ params, request }: ActionFunctionArgs) {
  const sessionId = params.sessionId;

  if (!sessionId) {
    return json({ error: "sessionId is required." }, { status: 400 });
  }

  const body = request.headers.get("content-type")?.includes("application/json")
    ? await request.json()
    : Object.fromEntries(await request.formData());

  const currentStep = String(body.currentStep || "review") as WorkflowStep;
  const payload = normalizeWorkflowFormPayload(body.progressPayload || body);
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

    if (!unsupported) {
      return json({ error: "Session not found." }, { status: 404 });
    }

    return json(unsupported);
  }

  const completed = completeWorkflowSession(sessionId, currentStep, payload, BASELINE_DURATION_MS);

  if (!completed) {
    return json({ error: "Session not found." }, { status: 404 });
  }

  return json(completed);
}