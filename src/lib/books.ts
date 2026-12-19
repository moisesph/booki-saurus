export type BookInfo = {
  slug: string; // for our URLs: /book/1-nephi
  churchCode: string; // how the Church names it in its URLs: /bofm/1-ne
  nameEn: string;
  nameEs: string;
  chapters: number;
};

export const BOOKS: BookInfo[] = [
  { slug: "1-nephi", churchCode: "1-ne", nameEn: "1 Nephi", nameEs: "1 Nefi", chapters: 22 },
  { slug: "2-nephi", churchCode: "2-ne", nameEn: "2 Nephi", nameEs: "2 Nefi", chapters: 33 },
  { slug: "jacob", churchCode: "jacob", nameEn: "Jacob", nameEs: "Jacob", chapters: 7 },
  { slug: "enos", churchCode: "enos", nameEn: "Enos", nameEs: "Enós", chapters: 1 },
  { slug: "jarom", churchCode: "jarom", nameEn: "Jarom", nameEs: "Jarom", chapters: 1 },
  { slug: "omni", churchCode: "omni", nameEn: "Omni", nameEs: "Omni", chapters: 1 },
  { slug: "words-of-mormon", churchCode: "w-of-m", nameEn: "Words of Mormon", nameEs: "Palabras de Mormón", chapters: 1 },
  { slug: "mosiah", churchCode: "mosiah", nameEn: "Mosiah", nameEs: "Mosíah", chapters: 29 },
  { slug: "alma", churchCode: "alma", nameEn: "Alma", nameEs: "Alma", chapters: 63 },
  { slug: "helaman", churchCode: "hel", nameEn: "Helaman", nameEs: "Helamán", chapters: 16 },
  { slug: "3-nephi", churchCode: "3-ne", nameEn: "3 Nephi", nameEs: "3 Nefi", chapters: 30 },
  { slug: "4-nephi", churchCode: "4-ne", nameEn: "4 Nephi", nameEs: "4 Nefi", chapters: 1 },
  { slug: "mormon", churchCode: "morm", nameEn: "Mormon", nameEs: "Mormón", chapters: 9 },
  { slug: "ether", churchCode: "ether", nameEn: "Ether", nameEs: "Éter", chapters: 15 },
  { slug: "moroni", churchCode: "moro", nameEn: "Moroni", nameEs: "Moroni", chapters: 10 },
];

export function getBook(slug: string) {
  return BOOKS.find((b) => b.slug === slug);
}
