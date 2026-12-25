import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../api";
import Logo from "../assets/logo.png";
import { useToast } from "../components/Toast";

const RegisterUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    document.title = "Daftar Akun — Inkel";
  }, []);

  const registerHandler = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrors({});

    try {
      await api.post("/api/register", {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      toast.success("Akun berhasil dibuat! Silakan masuk.");
      navigate("/login");
    } catch (error) {
      setErrors(error.response?.data || {});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-lg max-w-4xl w-full overflow-hidden grid md:grid-cols-2">
        <div className="p-8 sm:p-10 flex flex-col justify-center space-y-6">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005A9C] hover:underline w-fit"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Login
          </Link>

          <div>
            <h1 className="font-serif text-3xl font-bold text-[#1B365D]">Daftar Pembaca</h1>
            <p className="text-sm text-slate-500 mt-1">
              Buat akun Inkel untuk menyukai dan berdiskusi pada setiap artikel.
            </p>
          </div>

          <form onSubmit={registerHandler} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Nama Lengkap</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama Anda"
                className="w-full h-10 px-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
              />
              {errors.name && <p className="text-xs text-red-600">{errors.name[0]}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full h-10 px-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
              />
              {errors.email && <p className="text-xs text-red-600">{errors.email[0]}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="w-full h-10 px-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
              />
              {errors.password && <p className="text-xs text-red-600">{errors.password[0]}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Konfirmasi Password</label>
              <input
                type="password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                placeholder="Ulangi password"
                className="w-full h-10 px-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-10 rounded-lg bg-[#005A9C] text-white text-sm font-semibold hover:bg-[#1B365D] transition-colors disabled:opacity-60"
            >
              {submitting ? "Mendaftar..." : "Daftar Sekarang"}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Sudah punya akun?</span>
            <Link
              to="/login"
              className="rounded-lg border border-slate-200 px-3.5 py-1.5 font-semibold text-[#005A9C] hover:bg-slate-50 transition-colors"
            >
              Masuk
            </Link>
          </div>
        </div>

        <div className="hidden md:block relative bg-[#1B365D]">
          <img
            className="object-cover w-full h-full opacity-85"
            src="https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=80"
            alt="Daftar Inkel"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B365D] via-[#1B365D]/40 to-transparent p-8 flex flex-col justify-end text-white">
            <div className="flex items-center gap-2.5 mb-2">
              <img src={Logo} alt="Inkel" className="h-7 w-7 rounded" />
              <span className="font-serif font-extrabold text-xl">Inkel</span>
            </div>
            <p className="text-xs text-[#A0E0EF]">
              IndonesiaArtikel — Bergabunglah bersama pembaca lainnya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterUser;
