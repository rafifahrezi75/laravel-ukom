import { Link } from "react-router-dom";
import { Newspaper, ShieldCheck, Users, ArrowRight } from "lucide-react";
import NavbarUser from "../navbarUser";
import Footer from "../../components/footer";

const AboutUser = () => {
  const pillars = [
    {
      icon: Newspaper,
      title: "Liputan Mendalam & Berimbang",
      desc: "Menyajikan berita aktual di bidang teknologi, ekonomi, pendidikan, kesehatan, olahraga, dan lingkungan secara jelas dan terverifikasi.",
    },
    {
      icon: Users,
      title: "Ruang Diskusi Pembaca",
      desc: "Pembaca dapat menyukai artikel favorit, menyimpan riwayat interaksi, serta berdiskusi langsung melalui kolom komentar yang termoderasi.",
    },
    {
      icon: ShieldCheck,
      title: "Manajemen Redaksi Modern",
      desc: "Dilengkapi panel admin terintegrasi untuk kurasi berita utama, pilihan editor, moderasi komentar, dan statistik portal secara real-time.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-[#1B365D] dark:text-slate-100 transition-colors">
      <NavbarUser />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section className="rounded-2xl bg-[#1B365D] text-white p-8 sm:p-12 space-y-4 shadow-sm">
          <span className="inline-flex items-center rounded-md bg-[#005A9C] px-2.5 py-1 text-xs font-semibold text-[#A0E0EF]">
            Tentang Inkel (IndonesiaArtikel)
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Portal Berita Digital dengan Pengalaman Membaca yang Bersih &amp; Cepat
          </h1>
          <p className="text-sm sm:text-base text-[#A0E0EF]/90 max-w-2xl leading-relaxed">
            Inkel (IndonesiaArtikel) dibangun menggunakan Laravel dan React untuk menghadirkan platform publikasi berita yang informatif bagi pembaca sekaligus mudah dikelola oleh tim redaksi.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/artikel"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#60C1E5] px-4 py-2 text-xs font-bold text-[#1B365D] hover:bg-[#A0E0EF] transition-colors"
            >
              Jelajahi Berita
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {import.meta.env.VITE_DEMO_MODE === "true" && (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Coba Mode Demo Admin
              </Link>
            )}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#60C1E5]/35 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#A0E0EF]/35 dark:bg-slate-800 text-[#005A9C] dark:text-[#60C1E5]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="text-base font-bold text-[#1B365D] dark:text-white">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutUser;
