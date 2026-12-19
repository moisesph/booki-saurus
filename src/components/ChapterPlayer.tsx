"use client";

import { useRef, useState } from "react";

type Props = {
  femaleUrl: string | null;
  maleUrl: string | null;
};

const SPEEDS = [0.75, 1, 1.25];

export default function ChapterPlayer({ femaleUrl, maleUrl }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [voice, setVoice] = useState<"female" | "male">(femaleUrl ? "female" : "male");
  const [speed, setSpeed] = useState(1);

  if (!femaleUrl && !maleUrl) {
    return (
      <p className="rounded-2xl bg-brand-cream p-4 text-center text-gray-600">
        Este capítulo todavía no tiene audio.
      </p>
    );
  }

  const src = voice === "female" ? femaleUrl : maleUrl;

  function changeSpeed(next: number) {
    setSpeed(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/5">
      {/* No crossOrigin attribute: it is not needed to play and avoids CORS problems. */}
      <audio
        key={src}
        ref={audioRef}
        controls
        preload="none"
        src={src ?? undefined}
        onLoadedMetadata={() => {
          if (audioRef.current) audioRef.current.playbackRate = speed;
        }}
        className="w-full"
      />

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        {femaleUrl && maleUrl && (
          <div className="flex gap-1 rounded-full bg-brand-cream p-1">
            {(["female", "male"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setVoice(v)}
                className={`rounded-full px-4 py-1.5 font-semibold transition ${
                  voice === v ? "bg-brand-green text-white" : "text-gray-700 hover:bg-white"
                }`}
              >
                {v === "female" ? "Voz femenina" : "Voz masculina"}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1">
          <span className="mr-1 text-gray-500">Velocidad</span>
          {SPEEDS.map((s) => (
            <button
              key={s}
              onClick={() => changeSpeed(s)}
              className={`rounded-full px-3 py-1.5 font-semibold transition ${
                speed === s ? "bg-brand-orange text-gray-900" : "bg-brand-cream text-gray-700 hover:bg-white"
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
