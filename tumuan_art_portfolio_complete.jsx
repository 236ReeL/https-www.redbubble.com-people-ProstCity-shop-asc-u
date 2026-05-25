export default function ArtistPortfolio() {
  const artworks = [
    {
      title: "Green Monster Girl",
      image:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Fantasy Character",
      image:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Cute Dark Art",
      image:
        "https://images.unsplash.com/photo-1515405295579-ba7b45403062?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Sketch Collection",
      image:
        "https://images.unsplash.com/photo-1518998053901-5348d3961a04?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Dream World",
      image:
        "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Cute Character",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
            🎨 ตัวม่วน Art Gallery
          </h1>

          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#gallery" className="hover:text-pink-400 transition">
              Gallery
            </a>
            <a href="#about" className="hover:text-pink-400 transition">
              About
            </a>
            <a href="#contact" className="hover:text-pink-400 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-pink-400 mb-4 uppercase tracking-[0.3em] text-sm">
            Portfolio Website
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            โลกภาพวาด
            <span className="text-pink-400 block">สุดแปลกน่ารัก ✨</span>
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            รวมผลงานภาพวาด คาแรกเตอร์แฟนตาซี งานสเก็ตช์ และโลกจินตนาการของฉัน
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#gallery"
              className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-2xl font-semibold transition shadow-xl"
            >
              ดูผลงาน
            </a>

            <a
              href="#contact"
              className="border border-white/20 hover:border-pink-400 px-6 py-3 rounded-2xl transition"
            >
              ติดต่อ
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-pink-500/20 blur-3xl rounded-full"></div>

          <img
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop"
            alt="art"
            className="relative rounded-3xl shadow-2xl border border-white/10"
          />
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-4xl font-bold">🖼️ Gallery</h3>

          <p className="text-gray-400">Art • Fantasy • Character Design</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {artworks.map((art, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-300 shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">
                <h4 className="text-xl font-semibold mb-2">{art.title}</h4>
                <p className="text-gray-400 text-sm">
                  Original artwork collection by ตัวม่วน
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-5xl mx-auto px-6 py-20 text-center"
      >
        <h3 className="text-4xl font-bold mb-8">✨ About Me</h3>

        <p className="text-lg text-gray-300 leading-relaxed">
          สวัสดี ฉันชอบวาดตัวละครแปลกน่ารัก งานแฟนตาซี และงานศิลปะที่เต็มไปด้วยจินตนาการ
          เว็บนี้สร้างขึ้นเพื่อรวมผลงานทั้งหมดของฉันไว้ในที่เดียว 💖
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center shadow-2xl">
          <h3 className="text-4xl font-bold mb-6">📩 Contact</h3>

          <p className="text-gray-300 mb-8">
            ติดตามผลงาน หรือสอบถามคอมมิชชันได้ทางโซเชียลมีเดีย
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-2xl transition"
            >
              Instagram
            </a>

            <a
              href="#"
              className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl transition"
            >
              TikTok
            </a>

            <a
              href="#"
              className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl transition"
            >
              Facebook
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
        © 2026 ตัวม่วน Art Portfolio — Designed with ✨
      </footer>
    </div>
  );
}
