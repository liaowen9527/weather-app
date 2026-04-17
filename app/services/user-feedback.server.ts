import { feedbackStateDetailSchema, type FeedbackStateDetail } from "../validators/workflow-session";

type FeedbackInput = Pick<
  FeedbackStateDetail,
  "sessionId" | "state" | "message" | "nextActionLabel" | "nextActionTarget"
>;

export function buildFeedbackState(input: FeedbackInput): FeedbackStateDetail {
  return feedbackStateDetailSchema.parse({
    id: crypto.randomUUID(),
    updatedAt: Date.now(),
    ...input
  });
}
