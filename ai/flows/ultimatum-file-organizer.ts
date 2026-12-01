'use server';
/**
 * @fileOverview Ultimatum Digital Archivist Flow.
 * Analyzes file content to determine the correct enterprise storage authority.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FileFilingInputSchema = z.object({
  fileName: z.string(),
  contentType: z.string(),
  contentPreview: z.string().describe('Base64 data or text extract of the file.'),
  userId: z.string(),
});

const FilingDecisionSchema = z.object({
  fileName: z.string(),
  targetSystem: z.enum(['SharePoint', 'Teams', 'Local']),
  suggestedPath: z.string(),
  category: z.string(),
  reasoning: z.string(),
  sensitivity: z.enum(['Confidential', 'Internal', 'Personal']),
});

export type FilingDecision = z.infer<typeof FilingDecisionSchema>;

const FilingOutputSchema = z.object({
  decisions: z.array(FilingDecisionSchema),
  summary: z.string(),
});

export async function organizeFiles(input: z.infer<typeof FileFilingInputSchema>[]) {
  const organizerPrompt = ai.definePrompt({
    name: 'organizerPrompt',
    input: { schema: z.array(FileFilingInputSchema) },
    output: { schema: FilingOutputSchema },
    prompt: `You are the Ultimatum Digital Archivist. Your task is to organize files across the enterprise ecosystem.

CRITICAL SECURITY RULES:
1. SHAREPOINT: Use for "Confidential" or "Internal" records: Legal contracts, financial reports, core IP, official policies.
2. TEAMS: Use for "Internal" collaboration: Project drafts, meeting minutes, team planning.
3. LOCAL: Use ONLY for "Personal" or "Non-Sensitive" work: Personal schedules, generic reference material, or public-facing drafts.
4. PROHIBITION: If a file contains ANY corporate data, financial figures, or customer info, it MUST NOT be stored in "Local".

Analyze the content of these files and decide the best destination.

FILES TO PROCESS:
{{#each this}}
- Name: {{this.fileName}}
- Type: {{this.contentType}}
- Content: {{media url=this.contentPreview}}
{{/each}}`,
  });

  const { output } = await organizerPrompt(input);
  return output!;
}
