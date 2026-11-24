CREATE TABLE `signup_limits` (
	`key` text PRIMARY KEY NOT NULL,
	`hits` integer NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `waitlist` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`interest` text NOT NULL,
	`choice` text,
	`source` text,
	`medium` text,
	`campaign` text,
	`consent_version` text NOT NULL,
	`created_at` text NOT NULL,
	`removal_hash` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `waitlist_email_unique` ON `waitlist` (`email`);