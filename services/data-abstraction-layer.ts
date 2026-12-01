/**
 * @fileOverview Ultimatum Data Abstraction Layer.
 * Translates business intents into system-specific dialects (SQL, Cypher, Vector, etc.)
 * and handles semantic schema mapping.
 */

export type Dialect = 'SQL' | 'CYPHER' | 'VECTOR' | 'JSON_PATH' | 'REST_QUERY';

export interface BusinessIntent {
  action: 'read' | 'write' | 'delete' | 'aggregate';
  entity: string;
  filters?: Record<string, any>;
  data?: any;
}

export interface SchemaMapping {
  [businessField: string]: string; // Maps "phoneNumber" -> "phone_no"
}

export class DataAbstractionLayer {
  /**
   * Translates a generic business intent into a specific technical payload for a connector.
   */
  static translate(intent: BusinessIntent, mapping: SchemaMapping, dialect: Dialect): any {
    // 1. Map business fields to technical fields
    const technicalData = intent.data ? this.mapFields(intent.data, mapping) : undefined;
    const technicalFilters = intent.filters ? this.mapFields(intent.filters, mapping) : undefined;

    // 2. Translate to dialect
    switch (dialect) {
      case 'SQL':
        return this.toSQL(intent.action, intent.entity, technicalFilters, technicalData);
      case 'CYPHER':
        return this.toCypher(intent.action, intent.entity, technicalFilters);
      case 'VECTOR':
        return { operation: 'similarity_search', query: intent.entity, filters: technicalFilters };
      default:
        return { ...intent, data: technicalData, filters: technicalFilters };
    }
  }

  private static mapFields(data: Record<string, any>, mapping: SchemaMapping): Record<string, any> {
    const mapped: Record<string, any> = {};
    for (const [key, value] of Object.entries(data)) {
      const technicalKey = mapping[key] || key;
      mapped[technicalKey] = value;
    }
    return mapped;
  }

  private static toSQL(action: string, table: string, filters?: any, data?: any): string {
    if (action === 'read') {
      const where = filters ? ` WHERE ${Object.entries(filters).map(([k, v]) => `${k} = '${v}'`).join(' AND ')}` : '';
      return `SELECT * FROM ${table}${where};`;
    }
    if (action === 'write') {
      const cols = Object.keys(data).join(', ');
      const vals = Object.values(data).map(v => `'${v}'`).join(', ');
      return `INSERT INTO ${table} (${cols}) VALUES (${vals});`;
    }
    return `ACTION_${action}_NOT_IMPLEMENTED`;
  }

  private static toCypher(action: string, label: string, filters?: any): string {
    const filterStr = filters ? ` {${Object.entries(filters).map(([k, v]) => `${k}: '${v}'`).join(', ')}}` : '';
    return `MATCH (n:${label}${filterStr}) RETURN n;`;
  }
}
