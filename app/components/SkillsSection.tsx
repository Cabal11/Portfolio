export default function SkillsSection() {
  const skills = [
    // Frontend
    { name: "JavaScript", category: "Frontend" },
    { name: "TypeScript", category: "Frontend" },
    { name: "HTML / CSS", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },

    // Backend
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "C#", category: "Backend" },
    { name: "REST APIs", category: "Backend" },

    // Database
    { name: "MySQL / SQL", category: "Database" },

    // Tools & Workflow
    { name: "Git / GitHub", category: "Tools & Workflow" },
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
