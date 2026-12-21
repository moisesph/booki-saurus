import * as cheerio from "cheerio";
import { cacheLife } from "next/cache";

import { audioUrl } from "@/lib/audio";

const BASE = "https://www.churchofjesuschrist.org/study";
const HEADERS = {
  "user-agent": "Connectosaurus/0.1 (personal project to learn English)",
};

type Heading = {
  title?: string;
  titleNumber?: string;
  studySummary?: string;
};

export type ChapterData = {
  heading: { en: Heading; es: Heading };
  verses: { number: number; textEn: string; textEs: string }[];
  audio: { femaleUrl: string | null; maleUrl: string | null };
};

async function fetchText(url: string) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} <- ${url}`);
  return res.text();
}

function parseChapter(html: string) {
  const $ = cheerio.load(html);
  const text = (sel: string) =>
    $(sel).first().text().replace(/\s+/g, " ").trim() || undefined;

  const heading: Heading = {
    title: text("header h1") ?? text("h1"),
    titleNumber: text("header .title-number"),
    studySummary: text("header .study-summary"),
  };

  const verses: { number: number; text: string }[] = [];
  $("p.verse").each((_, el) => {
    const $el = $(el);
    const number = Number(($el.attr("id") ?? "").replace(/^p/, ""));
    $el.find(".verse-number, sup").remove(); // removes the verse number and footnote letters
    const t = $el.text().replace(/\s+/g, " ").trim();
    if (Number.isInteger(number) && number > 0 && t)
      verses.push({ number, text: t });
  });

  return { heading, verses };
}

// Looks for the audio asset IDs. Two attempts, both unverified against the live site:
// 1) the content JSON endpoint (it says which voice is which),
// 2) any /v1/assets/<id> found inside the chapter HTML (voice order is a guess).
async function findAudio(churchCode: string, chapter: number, htmlEn: string) {
  const found: { female?: string; male?: string } = {};

  try {
    const url = `${BASE}/api/v3/language-pages/type/content?lang=eng&uri=/scriptures/bofm/${churchCode}/${chapter}`;
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) {
      const json = await res.json();
      for (const a of json?.meta?.audio ?? []) {
        const id = String(a?.mediaUrl ?? "").match(/[0-9a-f]{40}/)?.[0];
        if (!id) continue;
        if (a.variant === "female") found.female = id;
        else if (a.variant === "male") found.male = id;
      }
    }
  } catch {
    // ignore, try the HTML next
  }

  if (!found.female && !found.male) {
    const ids = [
      ...new Set(
        [
          ...htmlEn.matchAll(
            /binary-lookup\.churchofjesuschrist\.org\/v1\/assets\/([0-9a-f]{40})/g,
          ),
        ].map((m) => m[1]),
      ),
    ];
    found.female = ids[0];
    found.male = ids[1];
  }

  return {
    femaleUrl: found.female ? audioUrl(found.female) : null,
    maleUrl: found.male ? audioUrl(found.male) : null,
  };
}

// Cached by Next.js for weeks: each chapter is downloaded once, not once per visitor.
export async function getChapter(
  churchCode: string,
  chapter: number,
): Promise<ChapterData> {
  "use cache";
  cacheLife("weeks");

  const pageUrl = (lang: "eng" | "spa") =>
    `${BASE}/scriptures/bofm/${churchCode}/${chapter}?lang=${lang}`;

  const [htmlEn, htmlEs] = await Promise.all([
    fetchText(pageUrl("eng")),
    fetchText(pageUrl("spa")),
  ]);

  const en = parseChapter(htmlEn);
  const es = parseChapter(htmlEs);

  if (en.verses.length === 0) {
    throw new Error(`No verses found (p.verse) for ${churchCode} ${chapter}`);
  }

  const esByNumber = new Map(es.verses.map((v) => [v.number, v.text]));

  return {
    heading: { en: en.heading, es: es.heading },
    verses: en.verses.map((v) => ({
      number: v.number,
      textEn: v.text,
      textEs: esByNumber.get(v.number) ?? "",
    })),
    audio: await findAudio(churchCode, chapter, htmlEn),
  };
}
