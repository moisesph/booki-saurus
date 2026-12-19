"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";

type Provider = "google" | "facebook";

export default function LoginPage() {
  const [loading, setLoading] = useState<Provider | null>(null);

  async function signIn(provider: Provider) {
    setLoading(provider);
    await authClient.signIn.social({ provider, callbackURL: "/" });
    // If everything goes well, the browser leaves for Google/Facebook and never gets here.
    setLoading(null);
  }

  return (
    <div className="flex justify-center px-6 py-16 md:py-24">
      <div className="flex w-full max-w-md flex-col gap-6 rounded-3xl bg-brand-cream p-8 text-center shadow-lg">
        <h1 className="font-serif text-3xl text-brand-green">Entrar a Connectosaurus</h1>
        <p className="text-gray-600">
          Inicia sesión para guardar tu progreso. Leer y escuchar es gratis y no
          necesita cuenta.
        </p>

        <button
          onClick={() => signIn("google")}
          disabled={loading !== null}
          className="flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-gray-800 shadow ring-1 ring-black/10 transition hover:bg-gray-50 disabled:opacity-60"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
            G
          </span>
          {loading === "google" ? "Abriendo Google…" : "Continuar con Google"}
        </button>

        <button
          onClick={() => signIn("facebook")}
          disabled={loading !== null}
          className="flex items-center justify-center gap-3 rounded-full bg-[#1877f2] px-6 py-3 font-semibold text-white shadow transition hover:brightness-110 disabled:opacity-60"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.2H7.5V14h2.8v8h3.2z" />
          </svg>
          {loading === "facebook" ? "Abriendo Facebook…" : "Continuar con Facebook"}
        </button>
      </div>
    </div>
  );
}
