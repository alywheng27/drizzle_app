// import { drizzle } from "drizzle-orm/node-mssql";
// import { migrate } from "drizzle-orm/node-mssql/migrator";
// import mssql from "mssql";
// import "dotenv/config";

// async function main() {
//   const databaseUrl = process.env.DATABASE_URL;
//   if (!databaseUrl) {
//     throw new Error("DATABASE_URL is not set.");
//   }

//   const pool = await mssql.connect(databaseUrl);

//   migrate(drizzle({ client: pool }), {
//     migrationsFolder: "./migrations",
//   });

//   await pool.close();
// }

// main();
