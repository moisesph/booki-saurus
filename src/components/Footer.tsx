import Link from "next/link";

import ContactLinks from "./ContactLinks";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-brand-green-dark px-6 py-10 text-white md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3">
          <Logo className="text-3xl" />
          <nav className="flex gap-4 text-sm text-white/80">
            <Link href="/" className="hover:text-white hover:underline">Inicio</Link>
            <Link href="/#books" className="hover:text-white hover:underline">Libros</Link>
            <Link href="/about" className="hover:text-white hover:underline">Acerca de</Link>
          </nav>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-brand-orange">Contacto</h3>
          <p className="text-sm text-white/80">Siéntete libre de escribirme.</p>
          <ContactLinks variant="dark" showText={false} />
          <p className="text-sm text-white/70">moisess.pleytez@gmail.com</p>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-6xl border-t border-white/20 pt-5 text-xs text-white/60">
        Connectosaurus es un proyecto independiente y gratuito para estudiantes
        de inglés. No es un sitio oficial de EnglishConnect ni de La Iglesia de
        Jesucristo de los Santos de los Últimos Días.
      </p>
    </footer>
  );
}
