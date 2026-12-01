
'use server';
/**
 * @fileOverview Ultimatum Next Step Suggestion.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const UltimatumNextStepInputSchema = z.object({
  currentContext: z.string(),
  integratedApps: z.array(z.string()),
  currentRecordData: z.string().optional(),
});
export type UltimatumNextStepInput = z.infer<typeof UltimatumNextStepInputSchema>;

const UltimatumNextStepOutputSchema = z.object({
  suggestions: z.array(z.object({
    text: z.string(),
    actionType: z.string().optional(),
  })),
});
export type UltimatumNextStepOutput = z.infer<typeof UltimatumNextStepOutputSchema>;

export async function ultimatumNextStepSuggestion(
  input: UltimatumNextStepInput
): Promise<UltimatumNextStepOutput> {
  const { output } = await ai.definePrompt({
    name: 'ultimatumNextStepPrompt',
    input: { schema: UltimatumNextStepInputSchema },
    output: { schema: UltimatumNextStepOutputSchema },
    prompt: `You are Ultimatum. Suggest next enterprise actions based on:
Context: {{{currentContext}}}
Apps: {{{integratedApps}}}`,
  })(input);
  return output!;
}
