export default function SkillsSection() {
  const skills = [
    //Languages
    {name: "TypeScript", category: "Languages"},
    {name: "JavaScript (ES6+)", category: "Languages"},
    {name: "SQL", category: "Languages"},
    {name: "HTML5", category: "Languages"},
    {name: "CSS3", category: "Languages"},

    // Frontend
    { name: "Next.js", category: "Frontend" },
    { name: "React", category: "Frontend" },
    { name: "TanStack Query", category: "Frontend" },
    { name: "Zod", category: "Frontend" },

    // Backend & APIS
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "REST APIs", category: "Backend" },
    { name: "Better Auth", category: "Backend" },
    { name: "JWT", category: "Backend" },
    { name: "Swagger", category: "Backend" },
    { name: "Scalar", category: "Backend" },

    // Database
    { name: "MySQL", category: "Database" },
    { name: "Postgresql", category: "Database" },
    { name: "Prisma ORM", category: "Database" },

    // Tools, workflow & testinf
    { name: "Git / GitHub", category: "Tools, Testing & Workflow" },
    { name: "Vitest", category: "Tools, Testing & Workflow" },
    { name: "Supertest", category: "Tools, Testing & Workflow" },
  ];

  const categories = [...new Set(skills.map((skill) => skill.category))];

  return (
    // Franja un tono más clara que el fondo, con filos arriba y abajo para separarla de las otras secciones
    <section className="section border-y border-border bg-bg-elevated py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-10 text-center text-2xl text-fg sm:text-3xl">
          Skills & Technologies
        </h2>

        {/* 4 categorías: en 2 columnas quedan en una cuadrícula de 2x2 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {categories.map((category) => (
            <div key={category} className="card p-6">
              <h3 className="mb-4 text-sm font-semibold text-fg">{category}</h3>

              {/* Una sola lista por categoría, con un <li> por tecnología */}
              <ul className="flex flex-wrap gap-2">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <li key={skill.name} className="chip text-sm text-fg">
                      {skill.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
