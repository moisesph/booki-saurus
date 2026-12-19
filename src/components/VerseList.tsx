type Verse = {
  number: number;
  textEn: string;
  textEs: string;
};

export default function VerseList({ verses }: { verses: Verse[] }) {
  return (
    <ol className="flex flex-col gap-4">
      {verses.map((v) => (
        <li
          key={v.number}
          id={`v${v.number}`}
          className="flex gap-4 rounded-2xl bg-brand-cream p-4 md:p-5"
        >
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-orange text-sm font-bold text-gray-900">
            {v.number}
          </span>
          <div>
            <p className="font-serif text-xl leading-relaxed text-gray-900">{v.textEn}</p>
            <p className="mt-2 leading-relaxed text-gray-600">{v.textEs}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
