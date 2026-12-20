import { ENTITY_BINDINGS } from "@/lib/sync/entityTables";
import { pendingMutationCount } from "@/lib/db/outbox";

export interface IntegrityReport {
  totalRecords: number;
  pending: number;
  issues: { entity: string; count: number }[];
}

/**
 * Read-only data-integrity scan. Walks every synced store and flags records
 * missing their primary key (`id`) — the shape that broke sync before. It NEVER
 * deletes or modifies anything; it only reports. Also surfaces the count of
 * mutations still waiting to sync.
 */
export async function checkDataIntegrity(): Promise<IntegrityReport> {
  let totalRecords = 0;
  const issues: { entity: string; count: number }[] = [];

  for (const b of ENTITY_BINDINGS) {
    const rows = (await b.table().toArray()) as Array<{ id?: unknown }>;
    totalRecords += rows.length;
    const missingId = rows.filter((r) => r.id === undefined || r.id === null).length;
    if (missingId > 0) issues.push({ entity: b.entity, count: missingId });
  }

  return { totalRecords, pending: await pendingMutationCount(), issues };
}
