
'use server';
/**
 * @fileOverview Ultimatum Dynamic Form Generation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UltimatumDynamicFormInputSchema = z.object({
  userIntent: z.string().describe('User intent for enterprise data entry.'),
});
export type UltimatumDynamicFormInput = z.infer<typeof UltimatumDynamicFormInputSchema>;

const FormFieldSchema = z.object({
  name: z.string(),
  label: z.string(),
  type: z.enum(['text', 'number', 'email', 'date', 'textarea', 'select', 'checkbox', 'password', 'url']),
  required: z.boolean().default(false),
  options: z.array(z.string()).optional(),
  placeholder: z.string().optional(),
  description: z.string().optional(),
});

const UltimatumDynamicFormOutputSchema = z.array(FormFieldSchema);
export type GenerateDynamicFormOutput = z.infer<typeof UltimatumDynamicFormOutputSchema>;

export async function generateDynamicForm(input: UltimatumDynamicFormInput): Promise<GenerateDynamicFormOutput> {
  const {output} = await ai.definePrompt({
    name: 'ultimatumDynamicFormPrompt',
    input: {schema: UltimatumDynamicFormInputSchema},
    output: {schema: UltimatumDynamicFormOutputSchema},
    prompt: `You are Ultimatum. Generate form fields for an enterprise SoR update.
User Intent: {{{userIntent}}}`,
  })(input);
  return output!;
}
