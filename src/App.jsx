import "./App.css";

function App() {
  const wa =
    "https://wa.me/6281539952365?text=Halo,%20saya%20ingin%20konsultasi%20mengenai%20layanan%20pendampingan%20akademik.";

  return (
    <>
      <header className="navbar">
        <div className="logo">EduAssist</div>

        <nav>
          <a href="#layanan">Layanan</a>
          <a href="#keunggulan">Keunggulan</a>
          <a href="#testimoni">Testimoni</a>
          <a href={wa} target="_blank">
            Hubungi
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="tag">
            Pendampingan Akademik Profesional
          </span>

          <h1>
            Solusi Cepat Untuk Tugas,
            <br />
            Presentasi, dan Project Akademik
          </h1>

          <p>
            Membantu mahasiswa dan pelajar menyelesaikan berbagai
            kebutuhan akademik dengan hasil yang rapi,
            profesional, dan tepat waktu.
          </p>

          <div className="hero-btns">
            <a href={wa} target="_blank" className="primary-btn">
              Konsultasi Sekarang
            </a>

            <a href="#layanan" className="secondary-btn">
              Lihat Layanan
            </a>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <h2>500+</h2>
          <p>Project Diselesaikan</p>
        </div>

        <div className="stat">
          <h2>98%</h2>
          <p>Tingkat Kepuasan</p>
        </div>

        <div className="stat">
          <h2>24/7</h2>
          <p>Layanan Konsultasi</p>
        </div>

        <div className="stat">
          <h2>3 Tahun+</h2>
          <p>Pengalaman</p>
        </div>
      </section>

      <section id="layanan" className="services">
        <h2>Layanan Kami</h2>

        <div className="service-grid">
          <div className="card">
            <h3>Makalah & Essay</h3>
            <p>
              Penyusunan tugas akademik sesuai kebutuhan.
            </p>
          </div>

          <div className="card">
            <h3>PowerPoint Profesional</h3>
            <p>
              Presentasi modern dengan desain menarik.
            </p>
          </div>

          <div className="card">
            <h3>Website & Coding</h3>
            <p>
              Bantuan project React, Java, Python, dan lainnya.
            </p>
          </div>

          <div className="card">
            <h3>Analisis Data</h3>
            <p>
              Pengolahan data dan penyusunan laporan penelitian.
            </p>
          </div>

          <div className="card">
            <h3>Desain Grafis</h3>
            <p>
              Poster, infografis, dan kebutuhan visual akademik.
            </p>
          </div>

          <div className="card">
            <h3>Revisi Dokumen</h3>
            <p>
              Perbaikan format, struktur, dan tata letak.
            </p>
          </div>
        </div>
      </section>

      <section id="keunggulan" className="advantages">
        <h2>Mengapa Memilih Kami?</h2>

        <div className="adv-grid">
          <div>
            ✓ Pengerjaan Tepat Waktu
          </div>
          <div>
            ✓ Komunikasi Cepat dan Responsif
          </div>
          <div>
            ✓ Hasil Rapi dan Profesional
          </div>
          <div>
            ✓ Konsultasi Gratis
          </div>
          <div>
            ✓ Revisi Sesuai Kesepakatan
          </div>
          <div>
            ✓ Harga Kompetitif
          </div>
        </div>
      </section>

      <section id="testimoni" className="testimonials">
        <h2>Apa Kata Klien?</h2>

        <div className="testimonial-grid">
          <div className="testimonial">
            <p>
              "Pelayanan cepat dan hasil sesuai ekspektasi."
            </p>
            <span>Mahasiswa Teknik</span>
          </div>

          <div className="testimonial">
            <p>
              "PPT yang dibuat sangat profesional."
            </p>
            <span>Mahasiswa Manajemen</span>
          </div>

          <div className="testimonial">
            <p>
              "Project website selesai tepat waktu."
            </p>
            <span>Mahasiswa Informatika</span>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Butuh Bantuan Akademik?</h2>

        <p>
          Konsultasikan kebutuhan Anda sekarang juga melalui
          WhatsApp.
        </p>

        <a href={wa} target="_blank" className="cta-btn">
          Hubungi via WhatsApp
        </a>
      </section>

      <footer>
        <p>
          © 2026 EduAssist. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default App;