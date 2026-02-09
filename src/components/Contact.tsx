const Contact = () => {
  return (
    <section id="contact" className="bg-[#0f172a] py-20 px-6 text-center">
      <h2 className="text-3xl font-bold text-white mb-6">Let's Work Together</h2>
      <p className="text-slate-400 max-w-2xl mx-auto mb-10">
        I am currently looking for new opportunities. Whether you have a question 
        or just want to say hi, I'll try my best to get back to you!
      </p>
      
      <a 
        href="mailto:emailkamu@gmail.com" 
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
      >
        Say Hello
      </a>
      
      <div className="mt-12 flex justify-center gap-6 text-slate-400">
        {/* Tambahkan link sosial media kamu di sini */}
        <span>LinkedIn</span>
        <span>GitHub</span>
        <span>Instagram</span>
      </div>
    </section>
  );
};

export default Contact;