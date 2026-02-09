const Hero = () => {
  return (
    <section className="relative min-h-[100vh] flex flex-col justify-center items-center bg-slate-50 px-8">
      {/* Tempat Foto/Avatar */}
      <div className="flex justify-center mb-6">
  <img
    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop"
    alt="Anastasha Profile"
    className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-lg object-cover"
  />
</div>
      
      {/* Teks Perkenalan */}
      <h1 className="text-4xl font-bold text-slate-900 text-center">
        Hello, I am Anastasha 👋
      </h1>
      <p className="text-xl text-slate-600 mt-4 text-center max-w-lg">
        Junior Web Developer <br>
        </br>Turning bugs into learning opportunities, one line of code at a time
      </p>

      {/* Tombol CTA */}
      <div className="mt-8 flex gap-4">
  <button 
    onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
  >
    Lihat Portofolio
  </button>
  
  <button 
    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
    className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition"
  >
    Hubungi Saya
  </button>
</div>
    </section>
  );
};

export default Hero;