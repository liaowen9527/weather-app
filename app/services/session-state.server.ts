import { feedbackStateSchema, sessionStatusSchema, type SessionStatus } from "../validators/workflow-session";

const DEFAULT_RESUME_WINDOW_MS = 24 * 60 * 60 * 1000;

export function computeResumeAvailableUntil(timestamp = Date.now()) {
  return timestamp + DEFAULT_RESUME_WINDOW_MS;
}

export function deriveSessionStatus(input: string): SessionStatus {
  return sessionStatusSchema.parse(input);
}

export function createInterruptedState(currentStep: string, timestamp = Date.now()) {
  return {
    status: sessionStatusSchema.parse("resumable"),
    currentStep,
    lastSavedAt: timestamp,
    resumeAvailableUntil: computeResumeAvailableUntil(timestamp)
  };
}

export function canResumeSession(resumeAvailableUntil: number | null | undefined, timestamp = Date.now()) {
  return Boolean(resumeAvailableUntil && resumeAvailableUntil >= timestamp);
}

export function createUnsupportedState(
  message: string,
  nextActionLabel = "Return to workflow",
  nextActionTarget = "/"
) {
  return {
    status: sessionStatusSchema.parse("unsupported"),
    feedbackState: feedbackStateSchema.parse("unavailable"),
    message,
    nextActionLabel,
    nextActionTarget
  };
}
