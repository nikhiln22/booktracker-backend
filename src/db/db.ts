import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { books } from "../models/book";
import { notes } from "../models/note";

const connectionString = process.env.DATABASE_URL || String(3000);

const client = postgres(connectionString, { prepare: false });

export const db = drizzle(client, {
  schema: { books, notes },
});
