import { json, type ActionFunctionArgs, type LoaderFunctionArgs } from "@remix-run/node";

import {
  getWorkflowSession,
  saveWorkflowSession
} from "../services/workflow-session.server";
import { normalizeWorkflowFormPayload, type WorkflowStep } from "../models/workflow-session";

export function loader({ params }: LoaderFunctionArgs) {
  const sessionId = params.sessionId;

  if (!sessionId) {
    return json({ error: "sessionId is required." }, { status: 400 });
  }

  const session = getWorkflowSession(sessionId);

  if (!session) {
    return json({ error: "Session not found." }, { status: 404 });
  }

  return json({ session });
}

export async function action({ params, request }: ActionFunctionArgs) {
  if (request.method !== "PATCH") {
    return json({ error: "Method not allowed." }, { status: 405 });
  }

  const sessionId = params.sessionId;

  if (!sessionId) {
    return json({ error: "sessionId is required." }, { status: 400 });
  }

  const body = request.headers.get("content-type")?.includes("application/json")
    ? await request.json()
    : Object.fromEntries(await request.formData());

  const currentStep = String(body.currentStep || "details") as WorkflowStep;
  const payload = normalizeWorkflowFormPayload(body.progressPayload || body);
  const updated = saveWorkflowSession(sessionId, currentStep, payload);

  if (!updated?.session) {
    return json({ error: "Session not found." }, { status: 404 });
  }

  return json(updated);
}
