import { drizzle } from "drizzle-orm/node-mssql";
import mssql from "mssql";
import * as schema from "./schema";

// const client = mssql.connect(process.env.DATABASE_URL as string);
export const db = drizzle(process.env.DATABASE_URL as string, {
  schema,
  logger: true,
});
