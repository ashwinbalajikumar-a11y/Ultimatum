import { NextResponse } from 'next/server';
import { ConnectorRegistry, type EnterpriseConnector } from '@/services/connector-layer';

export async function GET(request: Request) {
  try {
    const connectors = (ConnectorRegistry.getAll() as EnterpriseConnector[]).map((c: EnterpriseConnector) => ({
      id: c.id,
      name: c.name,
      category: c.category,
      dialect: c.dialect,
      schema: Object.keys(c.schemaMapping),
    }));

    return NextResponse.json({
      status: 'operational',
      timestamp: new Date().toISOString(),
      connectorCount: connectors.length,
      connectors,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to list connectors' },
      { status: 500 }
    );
  }
}
