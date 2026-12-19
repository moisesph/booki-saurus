import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-linear-to-br from-brand-green to-brand-green-dark text-white"
    >
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/5" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 py-12 md:grid-cols-2 md:px-12 md:py-16">
        <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-left">
          <h1 className="font-serif text-4xl leading-tight md:text-5xl">
            Lee, escucha y <span className="text-brand-orange">aprende</span> inglés.
          </h1>
          <p className="max-w-lg text-lg md:text-xl">
            El Libro de Mormón en inglés con el español al lado, y las palabras
            que se iluminan mientras suena el audio.
          </p>
          <a
            href="#books"
            className="rounded-full bg-brand-orange px-8 py-3 text-lg font-bold text-gray-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-orange-dark"
          >
            Elegir un libro
          </a>
        </div>

        <div className="flex justify-center">
          <Image
            src="/dino.png"
            alt="Dinosaurio maestro con lentes y un libro de inglés"
            width={512}
            height={594}
            priority
            className="animate-float h-auto w-48 drop-shadow-2xl md:w-72"
          />
        </div>
      </div>
    </section>
  );
}
