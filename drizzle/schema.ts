import {
  bit,
  // date,
  datetime,
  // datetime2,
  int,
  mssqlTable,
  primaryKey,
  real,
  unique,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mssql-core";

export const UserTable = mssqlTable(
  "user",
  {
    id: int().primaryKey().identity(),
    name: varchar("name", { length: 255 }).notNull(),
    age: int().notNull(),
    // age2: int().notNull().$default(() => Math.random()),
    email: varchar("email", { length: 255 }).unique().notNull(),
    role: varchar("role", { length: 255 })
      .default("BASIC")
      .notNull()
      .$type<"BASIC" | "PRO">(),
    // date1: datetime("date1").notNull().defaultGetDate(),
    // date2: date("date3").notNull().default(sql`getdate()`),
    // date3: datetime2("date4", { precision: 3 })
    //   .notNull()
    //   .default(sql`sysdatetime()`),
  },
  (table) => {
    return [
      uniqueIndex("emailIndex").on(table.email),
      unique("uniqueNameAndAge").on(table.name, table.age),
    ];
  },
);

// one-to-one relationship
export const UserPreferencesTable = mssqlTable("userPreferences", {
  id: int().primaryKey().identity(),
  emailUpdates: bit("emailUpdates").default(false).notNull(),
  userId: int("userId")
    .references(() => UserTable.id)
    .notNull(),
  // userID2: int("userId")
  //   .references(() => UserTable.id, { onDelete: "cascade" })
  //   .notNull(),
});

// one-to-many relationship
export const PostTable = mssqlTable("post", {
  id: int().primaryKey().identity(),
  title: varchar("title", { length: 255 }).notNull(),
  averageRating: real("averageRating").notNull().default(0),
  createdAt: datetime("createdAt").defaultGetDate().notNull(),
  updatedAt: datetime("updatedAt").defaultGetDate().notNull(),
  authorId: int("authorId")
    .references(() => UserTable.id)
    .notNull(),
});

// many-to-many relationship
export const CategoryTable = mssqlTable("category", {
  id: int().primaryKey().identity(),
  name: varchar("name", { length: 255 }).notNull(),
});

export const PostCategoryTable = mssqlTable(
  "postCategory",
  {
    postId: int("postId")
      .references(() => PostTable.id)
      .notNull(),
    categoryId: int("categoryId")
      .references(() => CategoryTable.id)
      .notNull(),
  },
  (table) => {
    return [primaryKey({ columns: [table.postId, table.categoryId] })];
  },
);
