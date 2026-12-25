import { Link } from "react-router-dom";
import { ArrowLeft, FileQuestion } from "lucide-react";
import NavbarUser from "./navbarUser";
import Footer from "../components/footer";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 dark:bg-slate-950 text-[#1B365D] dark:text-slate-100">
      <NavbarUser />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center space-y-5">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A0E0EF]/30 dark:bg-slate-800 text-[#005A9C] dark:text-[#60C1E5]">
          <FileQuestion className="h-8 w-8" />
        </span>
        <div className="space-y-2 max-w-md">
          <p className="text-xs font-bold uppercase tracking-widest text-[#005A9C] dark:text-[#60C1E5]">
            Error 404
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B365D] dark:text-white">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Artikel atau halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau alamat URL tidak sesuai.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#005A9C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B365D] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Link>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
