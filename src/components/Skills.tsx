const Skills = () => {
  const skillCategories = [
    {
      title: "Front-End",
      skills: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
      icon: "🎨"
    },
    {
      title: "Back-End",
      skills: ["Node.js", "Express", "PostgreSQL", "Prisma"],
      icon: "⚙️"
    },
    {
      title: "Tools & Others",
      skills: ["Git", "Docker", "VS Code", "Vercel"],
      icon: "🚀"
    }
  ];

  return (
    <section id="skills" className="py-20 px-8 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
          Technical Skills
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-4">{cat.icon}</div>
              <h3 className="text-xl font-bold mb-4 text-slate-800">{cat.title}</h3>
              <ul className="space-y-2">
                {cat.skills.map((skill, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-600">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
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
};

export default Skills;