const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce App",
      description: "Platform belanja online dengan fitur keranjang dan pembayaran real-time.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=600&h=400&auto=format&fit=crop",
      tech: ["React", "Node.js", "MongoDB"],
      link: "#"
    },
    {
      title: "Task Management Tool",
      description: "Aplikasi produktivitas untuk mengelola tugas harian dengan fitur drag-and-drop.",
      image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=600&h=400&auto=format&fit=crop",
      tech: ["TypeScript", "Tailwind CSS", "Firebase"],
      link: "#"
    },
    {
      title: "Weather Dashboard",
      description: "Dashboard cuaca yang mengambil data dari API eksternal dengan visualisasi grafik.",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=600&h=400&auto=format&fit=crop",
      tech: ["React", "Chart.js", "OpenWeather API"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Featured Projects</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-500 transition-all duration-300 shadow-sm hover:shadow-xl">
              
              {/* Gambar Project Sekarang Muncul di Sini */}
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
              />
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{project.title}</h3>
                <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                
                <a href={project.link} className="inline-block text-blue-600 font-bold hover:underline">
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;