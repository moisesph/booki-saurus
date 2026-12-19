import Link from "next/link";

import { BOOKS } from "@/lib/books";

export default function BookGrid() {
  return (
    <section id="books" className="px-6 py-14 md:px-12 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 text-center font-serif text-3xl text-brand-green md:text-4xl">
          Elige un libro
        </h2>
        <p className="mb-10 text-center text-gray-600">
          Inglés arriba, español abajo.
        </p>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {BOOKS.map((book, i) => (
            <li key={book.slug}>
              <Link
                href={`/book/${book.slug}`}
                className="flex h-full flex-col items-center gap-1 rounded-2xl bg-brand-cream p-5 text-center shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-orange text-sm font-bold text-gray-900">
                  {i + 1}
                </span>
                <span className="mt-2 font-serif text-xl text-brand-green">{book.nameEn}</span>
                <span className="text-sm text-gray-600">{book.nameEs}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
