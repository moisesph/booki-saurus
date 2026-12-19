/**
 * Loads ONE chapter (English + Spanish + audio) into the database.
 *
 * Usage:
 *   npm run ingest -- 1-nephi 1
 *   npm run ingest -- 1-nephi 1 --audio-female <assetId> --audio-male <assetId>
 *   npm run ingest -- 1-nephi 1 --debug
 *
 * What it does:
 *  1. Downloads the chapter page in English and Spanish and extracts the verses.
 *  2. Tries to find the audio asset IDs. If it cannot, use the --audio-female /
 *     --audio-male flags (the ID is the long hash in
 *     .../v1/assets/<ID>/64000/default.mp3).
 *  3. Saves everything (running it again updates instead of duplicating).
 *
 * Important: it stores the stable audio URL, it does NOT download the mp3.
 */
import * as cheerio from "cheerio";
import { sql } from "drizzle-orm";

import { audioUrl } from "../src/lib/audio";
import { BOOKS, getBook } from "../src/lib/books";
import { db } from "../src/lib/db/client";
import {
  books,
  chapters,
  verses,
  type ChapterHeading,
} from "../src/lib/db/schema";

const BASE = "https://www.churchofjesuschrist.org/study";
const HEADERS = {
  "user-agent": "Connectosaurus/0.1 (personal project to learn English)",
};

// ---------- arguments ----------
const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const debug = args.includes("--debug");
const positional = args.filter(
  (a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"),
);
const [slug, chapterArg] = positional;
const chapterNumber = Number(chapterArg);

const book = slug ? getBook(slug) : undefined;
if (!book || !Number.isInteger(chapterNumber) || chapterNumber < 1) {
  console.error(
    `Usage: npm run ingest -- <book> <chapter>\nBooks: ${BOOKS.map((b) => b.slug).join(", ")}`,
  );
  process.exit(1);
}

// ---------- helpers ----------
async function fetchText(url: string) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} <- ${url}`);
  return res.text();
}

function parseChapter(html: string) {
  const $ = cheerio.load(html);
  const text = (sel: string) =>
    $(sel).first().text().replace(/\s+/g, " ").trim() || undefined;

  const heading: ChapterHeading = {
    title: text("header h1") ?? text("h1"),
    titleNumber: text("header .title-number"),
    subtitle: text("header .subtitle"),
    intro: text("header .intro"),
    studySummary: text("header .study-summary"),
  };

  const list: { number: number; text: string }[] = [];
  $("p.verse").each((_, el) => {
    const $el = $(el);
    const number = Number(($el.attr("id") ?? "").replace(/^p/, ""));
    $el.find(".verse-number, sup").remove(); // removes the verse number and footnote letters
    const t = $el.text().replace(/\s+/g, " ").trim();
    if (Number.isInteger(number) && number > 0 && t) list.push({ number, text: t });
  });

  return { heading, verses: list };
}

async function findAudioIds() {
  const url = `${BASE}/api/v3/language-pages/type/content?lang=eng&uri=/scriptures/bofm/${book!.churchCode}/${chapterNumber}`;
  const found: { female?: string; male?: string } = {};
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) throw new Error(`${res.status}`);
    const json = await res.json();
    const audio = json?.meta?.audio ?? [];
    if (debug) console.log("meta.audio =", JSON.stringify(audio, null, 2));
    for (const a of audio) {
      const id = String(a?.mediaUrl ?? "").match(/[0-9a-f]{40}/)?.[0];
      if (!id) continue;
      if (a.variant === "female") found.female = id;
      else if (a.variant === "male") found.male = id;
    }
  } catch (err) {
    console.warn(`⚠ Could not read the audio automatically (${err}).`);
  }
  return found;
}

// ---------- main ----------
async function main() {
  const { churchCode } = book!;
  console.log(`→ ${book!.nameEn} ${chapterNumber}`);

  const en = parseChapter(
    await fetchText(`${BASE}/scriptures/bofm/${churchCode}/${chapterNumber}?lang=eng`),
  );
  const es = parseChapter(
    await fetchText(`${BASE}/scriptures/bofm/${churchCode}/${chapterNumber}?lang=spa`),
  );
  console.log(`  verses: ${en.verses.length} in English, ${es.verses.length} in Spanish`);

  if (en.verses.length === 0 || es.verses.length === 0) {
    throw new Error(
      "No verses found (p.verse). The page structure must be different. Run with --debug and share the output.",
    );
  }
  if (en.verses.length !== es.verses.length) {
    console.warn("⚠ The number of verses does not match between languages. Check the result.");
  }
  if (debug) {
    console.log("heading EN:", en.heading);
    console.log("verse 1 EN:", en.verses[0]);
    console.log("verse 1 ES:", es.verses[0]);
  }

  const auto = await findAudioIds();
  const femaleId = flag("audio-female") ?? auto.female;
  const maleId = flag("audio-male") ?? auto.male;
  console.log(`  audio: female=${femaleId ? "yes" : "no"}, male=${maleId ? "yes" : "no"}`);

  const position = BOOKS.findIndex((b) => b.slug === book!.slug) + 1;
  const [bookRow] = await db
    .insert(books)
    .values({ slug: book!.slug, nameEn: book!.nameEn, nameEs: book!.nameEs, position })
    .onConflictDoUpdate({
      target: books.slug,
      set: { nameEn: book!.nameEn, nameEs: book!.nameEs },
    })
    .returning();

  // Only overwrite the audio if we found a new one.
  const audioSet: { audioFemaleUrl?: string; audioMaleUrl?: string } = {};
  if (femaleId) audioSet.audioFemaleUrl = audioUrl(femaleId);
  if (maleId) audioSet.audioMaleUrl = audioUrl(maleId);

  const [chapterRow] = await db
    .insert(chapters)
    .values({
      bookId: bookRow.id,
      number: chapterNumber,
      headingEn: en.heading,
      headingEs: es.heading,
      ...audioSet,
    })
    .onConflictDoUpdate({
      target: [chapters.bookId, chapters.number],
      set: { headingEn: en.heading, headingEs: es.heading, ...audioSet },
    })
    .returning();

  const esByNumber = new Map(es.verses.map((v) => [v.number, v.text]));
  await db
    .insert(verses)
    .values(
      en.verses.map((v) => ({
        chapterId: chapterRow.id,
        number: v.number,
        textEn: v.text,
        textEs: esByNumber.get(v.number) ?? "",
      })),
    )
    .onConflictDoUpdate({
      target: [verses.chapterId, verses.number],
      set: { textEn: sql`excluded.text_en`, textEs: sql`excluded.text_es` },
    });

  console.log(`✔ Saved. Open http://localhost:3000/book/${book!.slug}/${chapterNumber}`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("✖", err);
    process.exit(1);
  });
