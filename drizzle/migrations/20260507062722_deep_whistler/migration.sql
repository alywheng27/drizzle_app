CREATE TABLE [category] (
	[id] int IDENTITY(1, 1),
	[name] varchar(255) NOT NULL,
	CONSTRAINT [category_pkey] PRIMARY KEY([id])
);
--> statement-breakpoint
CREATE TABLE [postCategory] (
	[postId] int,
	[categoryId] int,
	CONSTRAINT [postCategory_pkey] PRIMARY KEY([postId],[categoryId])
);
--> statement-breakpoint
CREATE TABLE [post] (
	[id] int IDENTITY(1, 1),
	[title] varchar(255) NOT NULL,
	[averageRating] real NOT NULL CONSTRAINT [post_averageRating_default] DEFAULT ((0)),
	[createdAt] datetime NOT NULL CONSTRAINT [post_createdAt_default] DEFAULT (getdate()),
	[updatedAt] datetime NOT NULL CONSTRAINT [post_updatedAt_default] DEFAULT (getdate()),
	[authorId] int NOT NULL,
	CONSTRAINT [post_pkey] PRIMARY KEY([id])
);
--> statement-breakpoint
CREATE TABLE [userPreferences] (
	[id] int IDENTITY(1, 1),
	[emailUpdates] bit NOT NULL CONSTRAINT [userPreferences_emailUpdates_default] DEFAULT ((0)),
	[userId] int NOT NULL,
	CONSTRAINT [userPreferences_pkey] PRIMARY KEY([id])
);
--> statement-breakpoint
CREATE TABLE [user] (
	[id] int IDENTITY(1, 1),
	[name] varchar(255) NOT NULL,
	[age] int NOT NULL,
	[email] varchar(255) NOT NULL,
	[role] varchar(255) NOT NULL CONSTRAINT [user_role_default] DEFAULT ('BASIC'),
	CONSTRAINT [user_pkey] PRIMARY KEY([id]),
	CONSTRAINT [uniqueNameAndAge] UNIQUE([name],[age]),
	CONSTRAINT [user_email_key] UNIQUE([email])
);
--> statement-breakpoint
ALTER TABLE [postCategory] ADD CONSTRAINT [postCategory_postId_post_id_fk] FOREIGN KEY ([postId]) REFERENCES [post]([id]);--> statement-breakpoint
ALTER TABLE [postCategory] ADD CONSTRAINT [postCategory_categoryId_category_id_fk] FOREIGN KEY ([categoryId]) REFERENCES [category]([id]);--> statement-breakpoint
ALTER TABLE [post] ADD CONSTRAINT [post_authorId_user_id_fk] FOREIGN KEY ([authorId]) REFERENCES [user]([id]);--> statement-breakpoint
ALTER TABLE [userPreferences] ADD CONSTRAINT [userPreferences_userId_user_id_fk] FOREIGN KEY ([userId]) REFERENCES [user]([id]);--> statement-breakpoint
CREATE UNIQUE INDEX [emailIndex] ON [user] ([email]);