const About = () => {
  return (
    <section id="about" className="py-20 px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 border-b-4 border-blue-600 w-fit">
          About Me
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-600">My Background</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              I am a web development student who believes that every error message is just a hidden lesson. My journey started with a curiosity for how things work behind the screen, and now I spend my days building applications and refining my skills in React and Node.js 🚀
            </p>
            <p className="text-slate-600 leading-relaxed">
              I might still be learning, but I am committed to creating apps that are simple, useful, and user-friendly. For me, development isn't just about perfect code—it's about the persistence to find a way when things get stuck.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-600">Key Values</h3>
            <div className="space-y-6">
  {/* Setiap item dibungkus flex agar ikon dan teks berdampingan */}
  <div className="flex items-start gap-4"> 
    {/* Ikon dengan ukuran tetap agar tidak gepeng */}
    <span className="text-xl shrink-0 mt-1">✅</span>
    
    <div>
      <h4 className="font-bold text-slate-800 text-lg">Attention to Detail</h4>
      <p className="text-slate-600 leading-relaxed">
        Ensuring precision in every line of code and UI element.
      </p>
    </div>
  </div>

  <div className="flex items-start gap-4">
    <span className="text-xl shrink-0 mt-1">✅</span>
    <div>
      <h4 className="font-bold text-slate-800 text-lg">Timeliness</h4>
      <p className="text-slate-600 leading-relaxed">
        Respecting project timelines and meeting deadlines.
      </p>
    </div>
  </div>

  <div className="flex items-start gap-4">
    <span className="text-xl shrink-0 mt-1">✅</span>
    <div>
      <h4 className="font-bold text-slate-800 text-lg">Clear Communication</h4>
      <p className="text-slate-600 leading-relaxed">
        Maintaining transparency and providing regular updates throughout the process.
      </p>
    </div>
  </div>
</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;