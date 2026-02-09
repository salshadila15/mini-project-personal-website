const Testimonials = () => {
  const reviews = [
    {
      name: "Alex Johnson",
      role: "Peer Student",
      comment: "A great team player who always finds creative solutions to complex coding problems. Very dedicated!"
    },
    {
      name: "Sarah Lee",
      role: "Mentor",
      comment: "Highly proactive and learns new technologies remarkably fast. The attention to detail in UI is impressive."
    },
    {
      name: "Budi Santoso",
      role: "Coding Partner",
      comment: "Collaborating was a breeze. Clear communication and always meets the internal project deadlines."
    }
  ];

  return (
    <section id="testimonials" className="w-full bg-slate-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
          What People Say
        </h2>

        {/* Grid Layout: 1 kolom di HP, 3 kolom di Laptop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              {/* Icon Kutipan Simpel */}
              <div className="text-blue-500 text-4xl mb-4">“</div>
              
              <p className="text-slate-600 italic mb-6">
                {item.comment}
              </p>

              <div className="flex items-center gap-3">
                {/* Inisial Nama sebagai pengganti Foto */}
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{item.name}</h4>
                  <p className="text-slate-500 text-xs">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;