import { eq, asc, desc, count, gt } from "drizzle-orm";
import { UserPreferencesTable, UserTable } from "@/drizzle/schema";
import { db } from "../drizzle/db";

export async function selectUser() {
  const row = await db
    .select({
      id: UserTable.id,
      name: UserTable.name,
      // count: count(UserTable.name),
      age: UserTable.age,
      email: UserTable.email,
      role: UserTable.role,
      preferenceId: UserPreferencesTable.id,
      emailUpdates: UserPreferencesTable.emailUpdates,
      preferenceUserId: UserPreferencesTable.userId,
    })
    .from(UserTable)
    .leftJoin(UserPreferencesTable, eq(UserTable.id, UserPreferencesTable.userId))
    .where(eq(UserTable.id, 1))
    // .groupBy(UserTable.name)
    // .having(columns => gt(columns.count, 1))
    .orderBy(asc(UserTable.id))
    .then((rows) => rows[0]);

  if (!row) return undefined;

  return {
    id: row.id,
    name: row.name,
    age: row.age,
    email: row.email,
    role: row.role,
    preferences:
      row.preferenceId === null
        ? null
        : {
            id: row.preferenceId,
            emailUpdates: row.emailUpdates,
            userId: row.preferenceUserId,
          },
  };
}

export async function insertUser() {
  const user = await db.insert(UserTable).values({
    name: "Aly",
    age: 29,
    email: "aly@test.com",
  });

  return user;
}

export async function insertUserPreferences() {
  const user = await db.insert(UserPreferencesTable).values({
    emailUpdates: true,
    userId: 1,
  });

  return user;
}

export async function updateUser() {
  const user = await db.update(UserTable).set({
    age: 30
  }).where(eq(UserTable.age, 29))
}

export async function deleteUser() {
  await db.delete(UserTable);
}
