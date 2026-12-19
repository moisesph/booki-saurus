"use client";

import Link from "next/link";

import { authClient } from "@/lib/auth-client";

export default function UserMenu() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <span className="h-10 w-16" aria-hidden="true" />;

  if (!session) {
    return (
      <Link
        href="/login"
        className="rounded-full border-2 border-white/70 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/10"
      >
        Entrar
      </Link>
    );
  }

  const { user } = session;
  return (
    <div className="flex items-center gap-2">
      {user.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={user.image}
          alt={user.name}
          referrerPolicy="no-referrer"
          className="h-9 w-9 rounded-full ring-2 ring-white/70"
        />
      ) : (
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-orange font-bold text-gray-900">
          {user.name.charAt(0).toUpperCase()}
        </span>
      )}
      <button
        onClick={() => authClient.signOut()}
        className="text-sm font-semibold text-white/90 hover:underline"
      >
        Salir
      </button>
    </div>
  );
}
