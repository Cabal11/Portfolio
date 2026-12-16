"use client"; // framer-motion necesita ejecutarse en el cliente

import { motion, MotionConfig } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiFileText, FiMail, FiMapPin } from "react-icons/fi";

export default function ContactSection() {
  return (
    <section className="section border-t border-border bg-bg-elevated py-16 sm:py-24">
      {/* reducedMotion="user": quita los desplazamientos si el sistema del visitante lo pide */}
      <MotionConfig reducedMotion="user">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="card card-accent mx-auto flex max-w-2xl flex-col items-center gap-6 p-8 text-center sm:p-12"
        >
          <div className="space-y-3">
            <h2 className="text-2xl text-fg sm:text-3xl">Contacto</h2>
            <p className="text-muted">
              Interesado en trabajar juntos? Tengamos una conversación
            </p>
          </div>

          {/* Ubicación */}
          <p className="flex items-center justify-center gap-2 text-sm text-muted">
            <FiMapPin aria-hidden className="h-4 w-4" />
            <span>Nosara, Guanacaste, Costa Rica</span>
          </p>

          {/* Acciones: la principal en azul, la secundaria sin color */}
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="mailto:cabalcetac0@gmail.com" className="btn">
              <FiMail aria-hidden className="h-4 w-4" />
              Ponte en contacto
            </a>
            <a
              href="/docs/cv_portfolio.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <FiFileText aria-hidden className="h-4 w-4" />
              Ver currículum
            </a>
          </div>

          {/* Redes: botones redondos. aria-label porque solo tienen icono */}
          <div className="flex w-full justify-center gap-3 border-t border-border pt-6">
            <a
              href="https://github.com/Cabal11"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-ghost h-11 w-11 rounded-full p-0"
            >
              <FaGithub aria-hidden className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/christopher-valerin-418b0b173/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn-ghost h-11 w-11 rounded-full p-0"
            >
              <FaLinkedin aria-hidden className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
