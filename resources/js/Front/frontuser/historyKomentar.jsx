import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MessageSquare, Calendar, ExternalLink } from "lucide-react";
import api from "../../api";
import NavbarUser from "../navbarUser";
import Footer from "../../components/footer";

const toList = (res) =>
  Array.isArray(res?.data?.data) ? res.data.data : res?.data?.data?.data || [];

const HistoryKomentar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [komentars, setKomentars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate("/loginuser");
      return;
    }
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    Promise.all([api.get("/api/user"), api.get("/api/indexkomentar")])
      .then(([userRes, komenRes]) => {
        const uid = userRes.data?.id;
        setKomentars(
          toList(komenRes).filter((k) => String(k.iduser) === String(uid))
        );
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [navigate, token]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-[#1B365D] dark:text-slate-100 transition-colors">
      <NavbarUser />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="border-b border-[#60C1E5]/30 dark:border-slate-800 pb-4 flex items-center gap-2.5">
          <MessageSquare className="h-6 w-6 text-[#005A9C] dark:text-[#60C1E5]" />
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#1B365D] dark:text-white">
              Riwayat Komentar
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Seluruh komentar yang pernah Anda kirimkan pada berita.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-slate-400">
            Memuat riwayat komentar...
          </div>
        ) : komentars.length > 0 ? (
          <div className="space-y-4">
            {komentars.map((k) => (
              <div
                key={k.id}
                className="rounded-xl border border-[#60C1E5]/35 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {k.tglkomen}
                  </span>
                  <Link
                    to={`/artikel/detail/${k.idartikel}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#005A9C] dark:text-[#60C1E5] hover:underline"
                  >
                    Lihat Berita
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {k.komentar}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#60C1E5]/30 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Anda belum pernah menulis komentar.
            </p>
            <Link
              to="/artikel"
              className="inline-flex items-center rounded-lg bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B365D]"
            >
              Baca Berita
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default HistoryKomentar;
