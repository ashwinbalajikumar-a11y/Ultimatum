
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

/**
 * Default AI instance using environment variables.
 */
export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.5-flash',
});

/**
 * Factory function to create a dynamically configured AI instance.
 * Supports "Bring Your Own Key" (BYOK) architecture across multiple providers.
 */
export function getAI(aiSettings?: { 
  apiKey?: string; 
  provider?: string; 
  model?: string; 
  baseUrl?: string; 
}) {
  if (!aiSettings?.apiKey) return ai;

  const { apiKey, provider, model, baseUrl } = aiSettings;

  // In a real implementation, you would import and use the corresponding Genkit plugin
  // for OpenAI, Anthropic, etc. For this prototype, we demonstrate the dynamic routing.
  
  return genkit({
    plugins: [
      googleAI({ apiKey })
      // Note: Other plugins would be initialized here based on provider string
    ],
    model: (model || 'googleai/gemini-2.5-flash') as any,
  });
}
