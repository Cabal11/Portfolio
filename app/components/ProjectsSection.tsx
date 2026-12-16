import Image from "next/image";
import type { IconType } from "react-icons";
import { FaYoutube } from "react-icons/fa";

type ProjectLink = {
  label: string;
  href: string;
  icon?: IconType;
  primary?: boolean; // la acción principal usa el botón azul
};

type Project = {
  title: string;
  description: string;
  image: string;
  alt: string;
  inProgress?: boolean;
  links: ProjectLink[];
};

// Para agregar un proyecto nuevo, solo agregar otro objeto a esta lista
const projects: Project[] = [
  {
    title:
      "App web de comercialización de la matricula del colegio Bocas de Nosara",
    description:
      "Aplicación web diseñada para brindar información actualizada sobre la institución y sus requisitos de acceso. Desarrollada con Next.js en el frontend y Node.js con Express en el backend, implementando APIs seguras con JWT y CORS, y utilizando MySQL como base de datos.",
    image: "/images/proyecto-uni.png",
    alt: "Proyecto Uni",
    links: [
      {
        label: "Ver Live demo →",
        href: "https://colegio-nosara.vercel.app/",
        primary: true,
      },
      {
        label: "Ver proyecto frontend →",
        href: "https://github.com/Cabal11/colegio-app.git",
      },
      {
        label: "Ver proyecto backend →",
        href: "https://github.com/Cabal11/backend-nodejs.git",
      },
      {
        label: "Video de YouTube",
        href: "https://youtu.be/c5q96sbK7W0",
        icon: FaYoutube,
      },
    ],
  },
  {
    title: "Sistema de gestión de pagos y servicios",
    description:
      "Aplicación web fullstack para gestionar pagos y contratos de servicios, con registro, edición, eliminación e historial de pagos. Incluye un dashboard con resúmenes financieros mensuales, autenticación segura y validaciones robustas. Desarrollada con Next.js, Node.js, Express y PostgreSQL.",
    image: "/images/login-recibos.png",
    alt: "Registro contratos",
    links: [
      {
        label: "Ver Live Demo →",
        href: "https://gestor-recibos.vercel.app/",
        primary: true,
      },
      {
        label: "Ver github →",
        href: "https://github.com/Cabal11/gestor-recibos.git",
      },
      {
        label: "Ver API Docs →",
        href: "https://demo-app-recibos.onrender.com/docs",
      },
    ],
  },
];

export default function ProjectsSection() {
  return (
    <section className="section py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-10 text-center text-2xl text-fg sm:text-3xl">
          Proyectos
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {projects.map((project) => (
            <article key={project.title} className="card flex flex-col p-2">
              {/* Imagen enmarcada: el overlay de sombra interior la hunde en el marco */}
              <div className="relative aspect-video overflow-hidden rounded-md bg-bg">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 [box-shadow:inset_0_0_0_1px_rgb(255_255_255/0.06),inset_0_2px_8px_rgb(0_0_0/0.4)]" />
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-6">
                <h3 className="mb-2 text-base font-semibold text-fg sm:text-lg">
                  {project.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-muted sm:text-base">
                  {project.description}
                </p>

                {project.inProgress && (
                  <p className="mt-4">
                    <span className="chip gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      Actualmente en desarrollo
                    </span>
                  </p>
                )}

                {/* mt-auto + flex-1 arriba: los botones quedan alineados abajo en ambas tarjetas */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.links.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${link.primary ? "btn" : "btn-ghost"} px-3.5 py-2 text-[13px]`}
                      >
                        {Icon && <Icon aria-hidden />}
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
