import { pgTable, text, timestamp, boolean, integer, serial } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name_ar: text("name_ar").notNull(),
  name_en: text("name_en").notNull(),
  description_ar: text("description_ar"),
  description_en: text("description_en"),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const tags = pgTable("tags", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name_ar: text("name_ar").notNull(),
  name_en: text("name_en").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const authors = pgTable("authors", {
  id: serial("id").primaryKey(),
  userId: text("user_id")
    .references(() => user.id, { onDelete: "cascade" }),
  bio_ar: text("bio_ar"),
  bio_en: text("bio_en"),
  title_ar: text("title_ar"),
  title_en: text("title_en"),
  avatar: text("avatar"),
  socialLinks: text("social_links"), // JSON stringified object
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title_ar: text("title_ar"),
  title_en: text("title_en"),
  excerpt_ar: text("excerpt_ar"),
  excerpt_en: text("excerpt_en"),
  content_ar: text("content_ar"),
  content_en: text("content_en"),
  isArabic: boolean("is_arabic").default(false).notNull(),
  isEnglish: boolean("is_english").default(false).notNull(),
  featuredImage: text("featured_image"),
  authorId: integer("author_id")
    .references(() => authors.id, { onDelete: "set null" }),
  views: integer("views").default(0).notNull(),
  publishedAt: timestamp("published_at"),
  seoTitle_ar: text("seo_title_ar"),
  seoTitle_en: text("seo_title_en"),
  seoDescription_ar: text("seo_description_ar"),
  seoDescription_en: text("seo_description_en"),
  seoKeywords: text("seo_keywords"),
  status: text("status").default("draft").notNull(), // draft, published
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const postCategories = pgTable("post_categories", {
  id: serial("id").primaryKey(),
  postId: integer("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  categoryId: integer("category_id")
    .notNull()
    .references(() => categories.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const postTags = pgTable("post_tags", {
  id: serial("id").primaryKey(),
  postId: integer("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  tagId: integer("tag_id")
    .notNull()
    .references(() => tags.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const postAnalytics = pgTable("post_analytics", {
  id: serial("id").primaryKey(),
  postId: integer("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  views: integer("views").default(0).notNull(),
  uniqueViews: integer("unique_views").default(0).notNull(),
  shares: integer("shares").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

