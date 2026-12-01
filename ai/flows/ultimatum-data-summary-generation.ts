
'use server';
/**
 * @fileOverview Ultimatum Data Summary Generation Flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UltimatumDataSummaryInputSchema = z.object({
  query: z.string().describe('User query about business performance.'),
  connectedAppData: z.string().describe('Aggregated data from authoritative SoRs.'),
});
export type UltimatumDataSummaryInput = z.infer<typeof UltimatumDataSummaryInputSchema>;

const UltimatumDataSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise high-level overview.'),
});
export type UltimatumDataSummaryOutput = z.infer<typeof UltimatumDataSummaryOutputSchema>;

export async function ultimatumDataSummaryGeneration(
  input: UltimatumDataSummaryInput
): Promise<UltimatumDataSummaryOutput> {
  const {output} = await ai.definePrompt({
    name: 'ultimatumDataSummaryPrompt',
    input: {schema: UltimatumDataSummaryInputSchema},
    output: {schema: UltimatumDataSummaryOutputSchema},
    prompt: `You are Ultimatum. Synthesize the following SoR data into a summary.

Query: {{{query}}}

SoR Data:
"""
{{{connectedAppData}}}
"""`,
  })(input);
  return output!;
}
