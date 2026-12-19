import Link from "next/link";

import Logo from "./Logo";
import UserMenu from "./UserMenu";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Libros", href: "/#books" },
  { label: "Acerca de", href: "/about" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-brand-green px-6 py-3 shadow-md md:px-12">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <Logo className="text-3xl md:text-4xl" />

        <nav className="flex items-center gap-2 md:gap-4">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hidden rounded-full px-3 py-2 font-semibold text-white/90 transition hover:bg-white/10 hover:text-white sm:block"
            >
              {link.label}
            </Link>
          ))}
          <UserMenu />
        </nav>
      </div>
    </header>
  );
}
