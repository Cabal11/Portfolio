'use client';

import Image from 'next/image';

export default function HeroSection() {
  return (
    // Sin fondo propio: el fondo lo da el body. Un degradado azul muy tenue arriba da profundidad.
    <section className="section bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--accent)_10%,transparent),transparent_60%)] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        {/* Medallón: la foto "incrustada" en un bisel elevado */}
        <div className="card mx-auto mb-8 w-fit rounded-full p-1.5 sm:mb-10">
          <Image
            src="/images/perfil.jpg"
            alt="Profile Picture"
            width={120}
            height={120}
            priority // está arriba del todo: que cargue primero
            className="rounded-full [box-shadow:var(--shadow-inset)]"
          />
        </div>

        <h1 className="text-4xl text-fg sm:text-5xl">Christopher</h1>

        {/* El cargo como etiqueta hundida, en tipografía mono */}
        <p className="mt-4 mb-8 sm:mb-10">
          <span className="chip">Junior Backend Developer</span>
        </p>

        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-pretty text-muted sm:text-base">
          Desarrollador backend en constante crecimiento, enfocado en crear
          sistemas y APIs escalables, eficientes y bien estructurados.
          Apasionado por entender a fondo cómo funcionan las tecnologías, con un
          enfoque autodidacta que impulsa mi aprendizaje continuo. Actualmente
          fortaleciendo mi inglés y siempre en búsqueda de nuevos desafíos que
          me permitan mejorar mis habilidades y aportar soluciones sólidas.
        </p>
      </div>
    </section>
  );
}
