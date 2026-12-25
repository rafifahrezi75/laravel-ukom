import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-[#60C1E5]/30 dark:border-slate-800 bg-[#1B365D] dark:bg-slate-950 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <img src={Logo} alt="Inkel" className="h-7 w-7 rounded" />
              <span className="text-lg font-extrabold tracking-tight">
                Inkel <span className="text-xs font-medium text-[#60C1E5]">(IndonesiaArtikel)</span>
              </span>
            </Link>
            <p className="text-sm text-[#A0E0EF]/80 leading-relaxed max-w-xs">
              Portal berita independen yang menyajikan liputan mendalam seputar teknologi, ekonomi, pendidikan, kesehatan, olahraga, dan lingkungan.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#60C1E5] mb-3">
              Navigasi
            </h3>
            <ul className="space-y-2 text-sm text-[#A0E0EF]/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/artikel" className="hover:text-white transition-colors">
                  Semua Berita
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Tentang Redaksi
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#60C1E5] mb-3">
              Akses Portal
            </h3>
            <ul className="space-y-2 text-sm text-[#A0E0EF]/85">
              <li>
                <Link to="/loginuser" className="hover:text-white transition-colors">
                  Masuk Pembaca
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  {import.meta.env.VITE_DEMO_MODE === "true" ? "Panel Admin / Mode Demo" : "Panel Admin"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#A0E0EF]/70">
          <p>&copy; {new Date().getFullYear()} Inkel (IndonesiaArtikel). Seluruh hak cipta dilindungi.</p>
          <p>Laravel + React Editorial Portal</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
