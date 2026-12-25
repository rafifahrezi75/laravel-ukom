import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, Shield } from "lucide-react";
import api from "../api";
import Logo from "../assets/logo.png";
import { useToast } from "../components/Toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    document.title = "Masuk — Inkel";
  }, []);

  const loginHandler = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrors({});

    try {
      const response = await api.post("/api/login", { email, password });
      const role = response.data.role || response.data.user?.role || "user";
      localStorage.setItem("token", response.data.token);
      localStorage.removeItem("demo_mode");

      if (role === "admin") {
        localStorage.removeItem("roles");
        toast.success(`Selamat datang, ${response.data.user?.name || "Admin"}!`);
        navigate("/admin/dashboard");
      } else {
        localStorage.setItem("roles", "user");
        toast.success(`Selamat datang, ${response.data.user?.name || "Pembaca"}!`);
        navigate("/");
      }
    } catch (error) {
      setErrors(error.response?.data || { message: "Email atau password salah." });
    } finally {
      setSubmitting(false);
    }
  };

  const demoLoginHandler = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const response = await api.post("/api/demo/enter", { role: "admin" });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("demo_mode", "true");
      localStorage.removeItem("roles");
      toast.success("Mode Demo Aktif. Anda masuk sebagai Admin.");
      navigate("/admin/dashboard");
    } catch (error) {
      setErrors(error.response?.data || { message: "Gagal masuk mode demo." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-lg max-w-4xl w-full overflow-hidden grid md:grid-cols-2">
        <div className="hidden md:block relative bg-[#1B365D]">
          <img
            className="object-cover w-full h-full opacity-85"
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80"
            alt="Inkel Editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B365D] via-[#1B365D]/40 to-transparent p-8 flex flex-col justify-end text-white">
            <div className="flex items-center gap-2.5 mb-2">
              <img src={Logo} alt="Inkel" className="h-7 w-7 rounded" />
              <span className="font-serif font-extrabold text-xl">Inkel</span>
            </div>
            <p className="text-xs text-[#A0E0EF] leading-relaxed">
              IndonesiaArtikel — Masuk satu pintu untuk Pembaca &amp; Tim Redaksi.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10 flex flex-col justify-center space-y-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005A9C] hover:underline w-fit"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Beranda
          </Link>

          <div>
            <h1 className="font-serif text-3xl font-bold text-[#1B365D]">Masuk ke Inkel</h1>
            <p className="text-sm text-slate-500 mt-1">
              Gunakan akun Pembaca atau Admin Anda untuk melanjutkan.
            </p>
          </div>

          <form onSubmit={loginHandler} className="space-y-4">
            <div className="space-y-1.5">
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

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full h-10 pl-3 pr-10 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 px-3 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-600">{errors.password[0]}</p>}
            </div>

            {errors.message && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                {errors.message}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-10 rounded-lg bg-[#005A9C] text-white text-sm font-semibold hover:bg-[#1B365D] transition-colors disabled:opacity-60"
            >
              {submitting ? "Memproses..." : "Masuk"}
            </button>

            {import.meta.env.VITE_DEMO_MODE === "true" && (
              <button
                type="button"
                disabled={submitting}
                onClick={demoLoginHandler}
                className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-lg border border-[#60C1E5] bg-[#A0E0EF]/25 text-[#1B365D] text-sm font-semibold hover:bg-[#A0E0EF]/45 transition-colors disabled:opacity-60"
              >
                <Shield className="h-4 w-4 text-[#005A9C]" />
                Masuk Mode Demo Admin
              </button>
            )}
          </form>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Belum punya akun pembaca?</span>
            <Link
              to="/register"
              className="rounded-lg border border-slate-200 px-3.5 py-1.5 font-semibold text-[#005A9C] hover:bg-slate-50 transition-colors"
            >
              Daftar Akun
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
