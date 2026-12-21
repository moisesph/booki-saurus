import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import ChapterPlayer from "@/components/ChapterPlayer";
import VerseList from "@/components/VerseList";
import { getBook } from "@/lib/books";
import { getChapter } from "@/lib/church";

type Params = PageProps<"/book/[slug]/[chapter]">["params"];

export default function ChapterPage({
  params,
}: PageProps<"/book/[slug]/[chapter]">) {
  return (
    <Suspense
      fallback={
        <p className="p-12 text-center text-gray-500">Cargando capítulo…</p>
      }
    >
      <ChapterContent params={params} />
    </Suspense>
  );
}

async function ChapterContent({ params }: { params: Params }) {
  const { slug, chapter: chapterParam } = await params;
  const book = getBook(slug);
  const number = Number(chapterParam);

  if (
    !book ||
    !Number.isInteger(number) ||
    number < 1 ||
    number > book.chapters
  ) {
    notFound();
  }

  const chapter = await getChapter(book.churchCode, number).catch((error) => {
    console.error(`Could not load ${book.slug} ${number}:`, error);
    return null;
  });

  const prev = number > 1 ? number - 1 : null;
  const next = number < book.chapters ? number + 1 : null;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 md:py-14">
      <Link
        href={`/book/${book.slug}`}
        className="text-sm font-semibold text-brand-green hover:underline"
      >
        ← {book.nameEn}
      </Link>
      <h1 className="mt-3 font-serif text-4xl text-brand-green">
        {book.nameEn} {number}
      </h1>
      <p className="mb-6 text-gray-600">
        {book.nameEs} {number}
      </p>

      {!chapter ? (
        <div className="rounded-3xl bg-brand-cream p-8 text-center text-gray-700">
          <p className="text-lg font-semibold">
            No pudimos cargar este capítulo.
          </p>
          <p className="mt-2">Intenta de nuevo en un momento.</p>
        </div>
      ) : (
        <>
          <div className="sticky top-[68px] z-10 mb-6">
            <ChapterPlayer
              femaleUrl={chapter.audio.femaleUrl}
              maleUrl={chapter.audio.maleUrl}
            />
          </div>

          {chapter.heading.en.studySummary && (
            <p className="mb-6 rounded-2xl border-l-8 border-brand-orange bg-white p-4 italic text-gray-600 shadow-sm">
              {chapter.heading.en.studySummary}
            </p>
          )}

          <VerseList verses={chapter.verses} />
        </>
      )}

      <nav className="mt-10 flex justify-between">
        {prev ? (
          <Link
            href={`/book/${book.slug}/${prev}`}
            className="rounded-full bg-brand-green px-6 py-3 font-bold text-white hover:bg-brand-green-dark"
          >
            ← Capítulo {prev}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/book/${book.slug}/${next}`}
            className="rounded-full bg-brand-green px-6 py-3 font-bold text-white hover:bg-brand-green-dark"
          >
            Capítulo {next} →
          </Link>
        )}
      </nav>
    </div>
  );
}
