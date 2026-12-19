import Image from "next/image";
import type { Metadata } from "next";

import ContactLinks from "@/components/ContactLinks";

export const metadata: Metadata = {
  title: "Acerca de | Connectosaurus",
  description: "Qué es Connectosaurus, por qué lo creé y cómo usarlo para aprender inglés.",
};

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const linkStyle = "font-semibold text-brand-green underline underline-offset-2 hover:text-brand-green-dark";

export default function AboutPage() {
  return (
    <>
      {/* Encabezado */}
      <section className="bg-linear-to-br from-brand-green to-brand-green-dark px-6 py-12 text-white md:px-12 md:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <Image
            src="/dino.png"
            alt="Dinosaurio maestro"
            width={512}
            height={594}
            className="h-auto w-36 drop-shadow-xl md:w-48"
          />
          <div>
            <h1 className="font-serif text-4xl md:text-5xl">Acerca de Connectosaurus</h1>
            <p className="mt-3 text-lg text-white/90">
              Una herramienta gratuita para aprender inglés leyendo el Libro de
              Mormón mientras escuchas su audio.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-3xl flex-col gap-12 px-6 py-14 text-lg leading-relaxed text-gray-700 md:px-0">
        <section className="flex flex-col gap-4">
          <h2 className="font-serif text-3xl text-brand-green">¿Qué es esto?</h2>
          <p>
            Connectosaurus muestra el Libro de Mormón en inglés con la traducción
            al español justo debajo de cada versículo, y un reproductor con el
            audio del capítulo. La idea es que leas en inglés, escuches cómo se
            pronuncia y consultes el español solo cuando lo necesites.
          </p>
          <p>
            Es <strong>totalmente gratis</strong> y está pensado para quienes
            estudian inglés, en especial los alumnos de{" "}
            <a href="https://www.englishconnect.org/es" className={linkStyle} {...external}>
              EnglishConnect
            </a>
            , un servicio de{" "}
            <a href="https://www.churchofjesuschrist.org/?lang=spa" className={linkStyle} {...external}>
              La Iglesia de Jesucristo de los Santos de los Últimos Días
            </a>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-serif text-3xl text-brand-green">¿Por qué lo hice?</h2>
          <p>
            Soy facilitador de EnglishConnect. Antes serví una misión: un
            servicio voluntario de tiempo completo, normalmente de 18 a 24
            meses, en el que miembros de la Iglesia dedican su tiempo a enseñar
            el evangelio y ayudar a otros, lejos de casa y muchas veces en un
            idioma nuevo.
          </p>
          <p>
            Yo llegué sin hablar inglés. En unos 3 meses pasé de 0 a 100
            hablándolo, y lo que más me ayudó fue leer el Libro de Mormón en
            inglés. Lo he leído ya 3 veces. Cuando lo lees con el audio puesto
            y te detienes en las palabras que no conoces, aprendes
            vocabulario, pronunciación y ritmo al mismo tiempo.
          </p>
          <p>
            Construí este sitio para que a ti te sea más fácil hacer lo mismo.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-serif text-3xl text-brand-green">¿Cómo se usa?</h2>
          <ol className="flex flex-col gap-3">
            {[
              "Elige un libro y un capítulo.",
              "Dale play al audio y sigue el texto en inglés con los ojos.",
              "Cuando aparezca una palabra que no conoces, pausa, mira el español de abajo y vuelve a escuchar el versículo.",
              "Repite el capítulo otro día. Cada vuelta se entiende más.",
            ].map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orange font-bold text-gray-900">
                  {i + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
          <p>
            Tip: baja la velocidad a 0.75x si el audio se siente muy rápido.
          </p>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-serif text-3xl text-brand-green">¿Quién soy?</h2>
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <Image
              src="/moises.jpg"
              alt="Foto de Moisés Pleytez"
              width={640}
              height={640}
              className="h-44 w-44 shrink-0 rounded-3xl object-cover shadow-lg ring-4 ring-brand-orange md:h-52 md:w-52"
            />
            <p>
              Me llamo Moisés Pleytez y vivo en Tegucigalpa, Honduras. Estudio
              Ciencias de la Computación en{" "}
              <a href="https://www.byui.edu/" className={linkStyle} {...external}>
                BYU-Idaho
              </a>{" "}
              a través de{" "}
              <a href="https://www.byupathway.edu/" className={linkStyle} {...external}>
                BYU-Pathway Worldwide
              </a>
              . La universidad tiene un costo, pero EnglishConnect y este sitio
              no cuestan nada.
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-3xl bg-brand-cream p-8">
          <h2 className="font-serif text-3xl text-brand-green">Contacto</h2>
          <p>
            ¿Encontraste un error, tienes una idea o solo quieres practicar
            inglés conmigo? Siéntete libre de contactarme, con gusto te respondo.
          </p>
          <ContactLinks variant="light" showText />
        </section>
      </div>
    </>
  );
}
