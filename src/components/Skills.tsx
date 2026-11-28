import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/3 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading">Skills & Tech Stack</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((category) => (
            <div
              key={category.title}
              className={`rounded-2xl border ${category.borderColor} bg-gradient-to-b ${category.color} p-6 sm:p-8 card-hover`}
            >
              <h3 className={`text-lg sm:text-xl font-semibold mb-4 sm:mb-5 ${category.textColor}`}>
                {category.title}
              </h3>
              <ul className="space-y-2.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-text-secondary text-sm"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${category.textColor} bg-current flex-shrink-0`} />
                    {skill}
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
