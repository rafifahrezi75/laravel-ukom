import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Sun,
  Moon,
  Shield,
  Heart,
  MessageSquare,
  LogOut,
  LogIn,
  Search,
  Bookmark,
} from "lucide-react";
import api from "../api";
import Logo from "../assets/logo.png";
import DemoBanner from "../components/DemoBanner";
import { useToast } from "../components/Toast";

const toList = (res) =>
  Array.isArray(res?.data?.data) ? res.data.data : res?.data?.data?.data || [];

const NavbarUser = () => {
  const [user, setUser] = useState(null);
  const [kategoris, setKategoris] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [enteringDemo, setEnteringDemo] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "dark";
  });

  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const token = localStorage.getItem("token");
  const isDemoEnabled = import.meta.env.VITE_DEMO_MODE === "true";

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    api
      .get("/api/indexkategori")
      .then((res) => setKategoris(toList(res)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }
    api
      .get("/api/user")
      .then((res) => setUser(res.data))
      .catch(() => setUser(null));
  }, [token]);

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setMobileOpen(false);
    navigate(q ? `/artikel?q=${encodeURIComponent(q)}` : "/artikel");
  };

  const handleAdminOrDemoClick = async () => {
    if (user?.role === "admin") {
      navigate("/admin/dashboard");
      return;
    }
    if (!isDemoEnabled) {
      navigate("/login");
      return;
    }
    if (enteringDemo) return;
    setEnteringDemo(true);
    try {
      const res = await api.post("/api/demo/enter", { role: "admin" });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("demo_mode", "true");
      localStorage.removeItem("roles");
      setMobileOpen(false);
      toast.success("Masuk ke Panel Admin (Mode Demo).");
      navigate("/admin/dashboard");
    } catch {
      navigate("/login");
    } finally {
      setEnteringDemo(false);
    }
  };

  const logoutHandler = async () => {
    if (token) {
      await api.post("/api/logout").catch(() => {});
    }
    localStorage.removeItem("token");
    localStorage.removeItem("roles");
    localStorage.removeItem("demo_mode");
    setUser(null);
    toast.info("Anda telah keluar dari akun.");
    navigate("/");
  };

  const params = new URLSearchParams(location.search);
  const currentKat = params.get("kategori") || "";
  const isHome = location.pathname === "/" || location.pathname === "/dashboard";
  const isAllNews = location.pathname === "/artikel" && !currentKat;
  const isAbout = location.pathname === "/about";

  const tabClass = (active) =>
    `relative py-2.5 px-1 whitespace-nowrap text-xs font-semibold tracking-wide transition-colors border-b-2 ${
      active
        ? "border-[#1B365D] dark:border-[#60C1E5] text-[#1B365D] dark:text-white"
        : "border-transparent text-slate-500 dark:text-slate-400 hover:text-[#1B365D] dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-[#FAF9F6] dark:bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img src={Logo} alt="Inkel" className="h-7 w-7 rounded-sm" />
            <div className="leading-none">
              <span className="font-serif text-xl font-bold tracking-tight text-[#1B365D] dark:text-white">
                Inkel
              </span>
              <span className="hidden sm:block text-[9px] font-semibold text-slate-500 dark:text-slate-400 tracking-[0.2em] uppercase mt-0.5">
                IndonesiaArtikel
              </span>
            </div>
          </Link>

          <form
            onSubmit={handleGlobalSearch}
            className="hidden md:flex flex-1 max-w-sm relative"
          >
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berita atau topik..."
              className="w-full h-9 rounded-md border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-3 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#005A9C]"
            />
          </form>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              to="/bookmark"
              className="inline-flex items-center justify-center h-8 w-8 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
              title="Bacaan Tersimpan"
            >
              <Bookmark className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className="inline-flex items-center justify-center h-8 w-8 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
              aria-label="Ubah tema"
              title={darkMode ? "Mode Terang" : "Mode Gelap"}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <span className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

            <button
              type="button"
              disabled={enteringDemo}
              onClick={handleAdminOrDemoClick}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-[#1B365D] dark:text-slate-200 hover:border-[#005A9C] hover:text-[#005A9C] transition-colors disabled:opacity-60"
            >
              <Shield className="h-3.5 w-3.5" />
              <span>
                {enteringDemo
                  ? "Memuat..."
                  : isDemoEnabled
                  ? "Admin / Demo"
                  : "Admin"}
              </span>
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-1">
                <Link
                  to="/like"
                  className="inline-flex items-center justify-center h-8 w-8 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                  title="Berita Disukai"
                >
                  <Heart className="h-4 w-4" />
                </Link>
                <Link
                  to="/historykomentar"
                  className="inline-flex items-center justify-center h-8 w-8 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                  title="Riwayat Komentar"
                >
                  <MessageSquare className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={logoutHandler}
                  className="ml-1 inline-flex items-center gap-1.5 rounded-md bg-[#1B365D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#005A9C] transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Keluar</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#005A9C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1B365D] transition-colors"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Masuk</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center h-8 w-8 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <nav className="border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-6 overflow-x-auto no-scrollbar">
            <Link to="/" className={tabClass(isHome)}>
              Beranda
            </Link>
            <Link to="/artikel" className={tabClass(isAllNews)}>
              Indeks
            </Link>
            {kategoris.map((kat) => (
              <Link
                key={kat.id}
                to={`/artikel?kategori=${encodeURIComponent(kat.kategori)}`}
                className={tabClass(currentKat === kat.kategori)}
              >
                {kat.kategori}
              </Link>
            ))}
            <Link to="/about" className={`ml-auto ${tabClass(isAbout)}`}>
              Redaksi
            </Link>
          </div>
        </nav>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-3">
            <form onSubmit={handleGlobalSearch} className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari berita..."
                className="w-full h-9 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 pl-9 pr-3 text-xs"
              />
            </form>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={enteringDemo}
                onClick={handleAdminOrDemoClick}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#1B365D] dark:text-slate-200"
              >
                <Shield className="h-3.5 w-3.5" />
                {enteringDemo ? "Memuat..." : isDemoEnabled ? "Admin / Demo" : "Admin"}
              </button>
              {user ? (
                <>
                  <Link
                    to="/like"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
                  >
                    <Heart className="h-3.5 w-3.5" /> Disukai
                  </Link>
                  <Link
                    to="/historykomentar"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium"
                  >
                    <MessageSquare className="h-3.5 w-3.5" /> Komentar
                  </Link>
                  <button
                    type="button"
                    onClick={logoutHandler}
                    className="inline-flex items-center gap-1 rounded-md bg-[#1B365D] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Keluar
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#005A9C] px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  <LogIn className="h-3.5 w-3.5" /> Masuk
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <DemoBanner user={user} variant="floating" />
    </>
  );
};

export default NavbarUser;
