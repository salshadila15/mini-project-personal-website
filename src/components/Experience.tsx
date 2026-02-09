const Experience = () => {
  return (
    // Memastikan background putih memanjang dari kiri ke kanan layar
    <section id="experience" className="w-full bg-white py-16">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-12 border-b-4 border-blue-500 w-fit pb-2">
          Experience
        </h2>

        <div className="space-y-12">
          {/* Item 1: Bootcamp (Terbaru) */}
          <div className="relative pl-8 border-l-2 border-slate-200">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 border-4 border-white"></div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Web Development Student</h3>
              <p className="text-blue-600 font-medium mb-2">[Nama Bootcamp] — Jan 2025 - Present</p>
              <p className="text-slate-600 leading-relaxed">
                Mastering modern web technologies including React, Node.js, and MongoDB. 
                Focusing on building scalable applications and maintaining clean, reusable code.
              </p>
            </div>
          </div>

          {/* Item 2: Freelance / Side Project (Tambahan) */}
          <div className="relative pl-8 border-l-2 border-slate-200">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-400 border-4 border-white"></div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Freelance Web Developer</h3>
              <p className="text-blue-600 font-medium mb-2">Self-Employed — 2024</p>
              <p className="text-slate-600 leading-relaxed">
                Helped local businesses establish their online presence by creating responsive landing pages. 
                Successfully delivered projects using HTML, CSS, and basic JavaScript.
              </p>
            </div>
          </div>

          {/* Item 3: Independent Projects */}
          <div className="relative pl-8 border-l-2 border-slate-200">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-300 border-4 border-white"></div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Independent Web Projects</h3>
              <p className="text-blue-600 font-medium mb-2">Portfolio Project — 2024</p>
              <p className="text-slate-600 leading-relaxed">
                Conceptualized and built a series of web applications to solve daily problems. 
                Focused on UI/UX improvements and mobile-first development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;