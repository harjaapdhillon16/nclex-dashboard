import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Neon HTTP driver: each query is one fetch, with no persistent WebSocket to keep
 * alive. The application has no multi-statement transactions, so the pooled driver
 * is unnecessary; the HTTP path is also more tolerant of serverless cold starts and
 * intermittent socket failures.
 */
const sql = neon(process.env.DATABASE_URL ?? "");

export const db = drizzle(sql, { schema });
export { schema };
