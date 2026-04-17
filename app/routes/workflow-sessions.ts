import { json, type ActionFunctionArgs } from "@remix-run/node";

import { createWorkflowSession } from "../services/workflow-session.server";

export async function action({ request }: ActionFunctionArgs) {
  const body = request.headers.get("content-type")?.includes("application/json")
    ? await request.json()
    : Object.fromEntries(await request.formData());

  const workflowId = String(body.workflowId || "");
  const userKey = body.userKey ? String(body.userKey) : "demo-user";

  if (!workflowId) {
    return json({ error: "workflowId is required." }, { status: 400 });
  }

  return json({ session: createWorkflowSession(userKey, workflowId) }, { status: 201 });
}
