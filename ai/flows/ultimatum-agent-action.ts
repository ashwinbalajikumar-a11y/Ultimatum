
'use server';

/**
 * @fileOverview Ultimatum Enterprise Orchestrator (Layer 2 & 3).
 * 
 * LAYER 2: Conversation & Intent Engine - Parses natural language into business intent.
 * LAYER 3: AI Tool Router - Directs intents to authorized system connectors.
 */
import { ai, getAI } from '@/ai/genkit';
import { z } from 'genkit';
import { ConnectorRegistry } from '@/services/connector-layer';
import { DataAbstractionLayer, BusinessIntent } from '@/services/data-abstraction-layer';

const UltimatumAgentActionInputSchema = z.object({
  command: z.string(),
  userId: z.string(),
  attachments: z.array(z.object({ url: z.string(), contentType: z.string() })).optional(),
});
export type UltimatumAgentActionInput = z.infer<typeof UltimatumAgentActionInputSchema>;

const OrchestrationLayerEnum = z.enum([
  'Conversation & Intent Engine',
  'AI Tool Router',
  'Policy & Execution Engine',
  'Integration Platform'
]);

const UltimatumAgentActionOutputSchema = z.object({
  message: z.string().describe('Synthesized answer or clarifying question.'),
  steps: z.array(z.object({
    layer: OrchestrationLayerEnum,
    action: z.string(),
    status: z.enum(['discovered', 'identified', 'routed', 'authorized', 'validated', 'verified', 'executed', 'persisted', 'failed']),
  })),
  referenceId: z.string().optional(),
  contributingSystems: z.array(z.string()).optional(),
  requiresApproval: z.boolean().optional(),
  auditLog: z.any().optional(),
});
export type UltimatumAgentActionOutput = z.infer<typeof UltimatumAgentActionOutputSchema>;

/**
 * Layer 4 & 5: Policy & Execution Engine + Integration Platform
 * Wrapped in a tool for LLM consumption.
 */
const abstractionTool = ai.defineTool(
  {
    name: 'abstractAndExecute',
    description: 'Executes a business intent via the Policy (Layer 4) & Integration (Layer 5) layers.',
    inputSchema: z.object({
      connectorId: z.string(),
      userId: z.string(),
      intent: z.object({
        action: z.enum(['read', 'write', 'aggregate']),
        entity: z.string(),
        filters: z.any().optional(),
        data: z.any().optional(),
      }),
    }),
    outputSchema: z.any(),
  },
  async (input) => {
    const connector = ConnectorRegistry.getConnector(input.connectorId);
    if (!connector) throw new Error(`Integration Platform: Bridge '${input.connectorId}' unavailable.`);

    // --- LAYER 4: Policy & Execution Engine ---
    // Identity & Permission Validation against native RBAC
    const { authenticated, reason } = await connector.authenticate(input.userId, input.intent.action as 'read' | 'write');
    
    if (!authenticated) {
      return { 
        success: false, 
        error: reason, 
        layer: 'Policy & Execution Engine',
        logEntry: {
          name: `AUTH_FAILURE: ${input.intent.entity}`,
          intent: `Identity violation on ${input.connectorId}`,
          targetSystem: connector.name,
          status: 'Failed',
          provenance: 'Policy-Engine',
          ownerId: input.userId,
        }
      };
    }

    // --- LAYER 5: Integration Platform ---
    // Dialect Translation (SQL/REST/Cypher) & Final System Handshake
    const translatedPayload = DataAbstractionLayer.translate(
      input.intent as BusinessIntent,
      connector.schemaMapping,
      connector.dialect
    );

    let result;
    if (input.intent.action === 'read') {
      result = await connector.read(translatedPayload, input.userId);
    } else {
      result = await connector.write(translatedPayload, input.userId);
    }

    // Attach metadata for the audit layer
    result.metadata = {
      layer: 'Integration Platform',
      system: connector.name,
      dialect: connector.dialect
    };

    if (input.intent.action === 'write') {
      result.logEntry = {
        name: `Write: ${input.intent.entity}`,
        intent: `Action ${input.intent.action} via ${input.connectorId}`,
        targetSystem: connector.name,
        status: result.success ? 'Persisted' : 'Failed',
        provenance: 'Integration-Platform-Handshake',
        ownerId: input.userId,
        referenceId: result.data?.transactionId || 'N/A',
      };
    }

    return result;
  }
);

/**
 * Main Orchestration Flow implementing the 5-layer internal architecture.
 */
export async function ultimatumAgentAction(input: z.infer<typeof UltimatumAgentActionInputSchema>) {
  const userAi = getAI(); 

  const prompt = userAi.definePrompt({
    name: 'orchestratorPrompt',
    input: { schema: UltimatumAgentActionInputSchema },
    output: { schema: UltimatumAgentActionOutputSchema },
    tools: [abstractionTool],
    prompt: `You are Ultimatum, an enterprise orchestrator operating via a 5-layer architecture.

LAYER 2: CONVERSATION & INTENT ENGINE
- Parse the user request to identify entities (Parts, Orders, Customers).
- If instructions are unclear, ASK CLARIFYING QUESTIONS before proceeding.

LAYER 3: AI TOOL ROUTER
- Map discovered intents to authorized connectors (SAP, Salesforce, Rockwell).
- Call the 'abstractAndExecute' tool with the correct UID context: {{{userId}}}.

LAYER 4 & 5: (Implicit in Tool Calls)
- The tool handles policy validation and system translation.

COMMAND (UID: {{{userId}}}): {{{command}}}

Your response MUST include a 'steps' array that accurately reflects your reasoning through these architectural layers.`,
  });

  const { output } = await prompt(input);
  return output!;
}
