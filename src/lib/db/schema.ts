import {
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  unique,
} from "drizzle-orm/pg-core";

export type ChapterHeading = {
  title?: string;
  subtitle?: string;
  intro?: string;
  titleNumber?: string;
  studySummary?: string;
};

export type WordTiming = {
  w: string;
  start: number;
  end: number;
};

export type VerseWordTiming = WordTiming & {
  i: number;
};

export type ChapterTimings = {
  heading: WordTiming[];
  verses: {
    verse: number;
    words: VerseWordTiming[];
  }[];
};

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameEn: text("name_en").notNull(),
  nameEs: text("name_es").notNull(),
  position: integer("position").notNull().unique(),
});

export const chapters = pgTable(
  "chapters",
  {
    id: serial("id").primaryKey(),
    bookId: integer("book_id")
      .notNull()
      .references(() => books.id, { onDelete: "cascade" }),
    number: integer("number").notNull(),
    headingEn: jsonb("heading_en").$type<ChapterHeading>().notNull(),
    headingEs: jsonb("heading_es").$type<ChapterHeading>().notNull(),
    audioFemaleUrl: text("audio_female_url"),
    audioMaleUrl: text("audio_male_url"),
    timings: jsonb("timings").$type<ChapterTimings>(),
  },
  (table) => [unique().on(table.bookId, table.number)],
);

export const verses = pgTable(
  "verses",
  {
    id: serial("id").primaryKey(),
    chapterId: integer("chapter_id")
      .notNull()
      .references(() => chapters.id, { onDelete: "cascade" }),
    number: integer("number").notNull(),
    textEn: text("text_en").notNull(),
    textEs: text("text_es").notNull(),
  },
  (table) => [unique().on(table.chapterId, table.number)],
);

export * from "./auth-schema";