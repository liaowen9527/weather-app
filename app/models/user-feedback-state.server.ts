import { buildFeedbackState } from "../services/user-feedback.server";

export function createResumableFeedback(sessionId: string) {
  return buildFeedbackState({
    sessionId,
    state: "resumable",
    message: "Progress saved. You can safely leave and resume this workflow later.",
    nextActionLabel: "Resume workflow",
    nextActionTarget: "/"
  });
}

export function createSuccessFeedback(sessionId: string, improvementPercent: number) {
  return buildFeedbackState({
    sessionId,
    state: "success",
    message: `Workflow completed. Current completion time improved by ${improvementPercent.toFixed(1)}%.`,
    nextActionLabel: "Start a new brief",
    nextActionTarget: "/"
  });
}
