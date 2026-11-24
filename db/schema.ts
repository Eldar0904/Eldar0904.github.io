import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core';
export const waitlist=sqliteTable('waitlist',{id:text('id').primaryKey(),email:text('email').notNull().unique(),interest:text('interest').notNull(),choice:text('choice'),source:text('source'),medium:text('medium'),campaign:text('campaign'),consentVersion:text('consent_version').notNull(),createdAt:text('created_at').notNull(),removalHash:text('removal_hash').notNull()});
export const signupLimits=sqliteTable('signup_limits',{key:text('key').primaryKey(),hits:integer('hits').notNull(),createdAt:integer('created_at').notNull()});
