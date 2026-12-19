import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getBook } from "@/lib/books";

export default function BookPage({ params }: PageProps<"/book/[slug]">) {
  return (
    <Suspense fallback={<p className="p-12 text-center text-gray-500">Cargando…</p>}>
      <BookContent params={params} />
    </Suspense>
  );
}

async function BookContent({ params }: { params: PageProps<"/book/[slug]">["params"] }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <Link href="/#libros" className="text-sm font-semibold text-brand-green hover:underline">
        ← Todos los libros
      </Link>
      <h1 className="mt-3 font-serif text-4xl text-brand-green md:text-5xl">{book.nameEn}</h1>
      <p className="mb-10 text-lg text-gray-600">{book.nameEs}</p>

      <ul className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
        {Array.from({ length: book.chapters }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            <Link
              href={`/book/${book.slug}/${n}`}
              className="flex h-14 items-center justify-center rounded-2xl bg-brand-cream text-lg font-bold text-brand-green ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:bg-brand-orange hover:text-gray-900"
            >
              {n}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
