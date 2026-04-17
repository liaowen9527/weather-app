import { z } from "zod";

export const workflowDefinitionSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  scopeSummary: z.string().min(1),
  excludedBehaviors: z.array(z.string()).default([]),
  targetTimeReductionPercent: z.number().int().positive().default(20),
  createdAt: z.number().int().nonnegative()
});

export const workflowDefinitionInputSchema = workflowDefinitionSchema.omit({
  createdAt: true
});

export type WorkflowDefinition = z.infer<typeof workflowDefinitionSchema>;
export type WorkflowDefinitionInput = z.infer<typeof workflowDefinitionInputSchema>;
