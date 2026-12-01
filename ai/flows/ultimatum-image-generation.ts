
'use server';
/**
 * @fileOverview Ultimatum Image Generation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UltimatumImageInputSchema = z.object({
  description: z.string(),
});
export type UltimatumImageInput = z.infer<typeof UltimatumImageInputSchema>;

const UltimatumImageOutputSchema = z.object({
  imageUrl: z.string(),
});
export type UltimatumImageOutput = z.infer<typeof UltimatumImageOutputSchema>;

export async function ultimatumImageGeneration(
  input: UltimatumImageInput
): Promise<UltimatumImageOutput> {
  const {media} = await ai.generate({
    model: 'googleai/imagen-4.0-fast-generate-001',
    prompt: input.description,
  });
  return { imageUrl: media?.url || '' };
}
