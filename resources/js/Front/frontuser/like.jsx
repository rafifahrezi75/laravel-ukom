import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Calendar, User } from "lucide-react";
import api from "../../api";
import NavbarUser from "../navbarUser";
import Footer from "../../components/footer";

const toList = (res) =>
  Array.isArray(res?.data?.data) ? res.data.data : res?.data?.data?.data || [];

const Like = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [likedArticles, setLikedArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate("/loginuser");
      return;
    }
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    Promise.all([
      api.get("/api/user"),
      api.get("/api/indexlike"),
      api.get("/api/indexartikel"),
    ])
      .then(([userRes, likeRes, artRes]) => {
        const uid = userRes.data?.id;
        const myLikeIds = new Set(
          toList(likeRes)
            .filter((l) => String(l.iduser) === String(uid))
            .map((l) => String(l.idartikel))
        );
        setLikedArticles(
          toList(artRes).filter((a) => myLikeIds.has(String(a.id)))
        );
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [navigate, token]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-[#1B365D] dark:text-slate-100 transition-colors">
      <NavbarUser />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="border-b border-[#60C1E5]/30 dark:border-slate-800 pb-4 flex items-center gap-2.5">
          <Heart className="h-6 w-6 text-rose-600 fill-rose-600" />
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#1B365D] dark:text-white">
              Berita Disukai
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Daftar artikel yang telah Anda sukai.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-slate-400">
            Memuat berita disukai...
          </div>
        ) : likedArticles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {likedArticles.map((item) => (
              <Link
                key={item.id}
                to={`/artikel/detail/${item.id}`}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-[#60C1E5]/30 dark:border-slate-800 shadow-sm hover:border-[#005A9C] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.judul}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="inline-block rounded-md bg-[#A0E0EF]/35 dark:bg-slate-800 px-2 py-0.5 text-xs font-semibold text-[#005A9C] dark:text-[#60C1E5]">
                      {item.kategori || "Berita"}
                    </span>
                    <h2 className="text-base font-bold text-[#1B365D] dark:text-white group-hover:text-[#005A9C] line-clamp-2">
                      {item.judul}
                    </h2>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3.5 w-3.5" />
                      {item.penulis}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.tgl}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#60C1E5]/30 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Anda belum menyukai berita apa pun.
            </p>
            <Link
              to="/artikel"
              className="inline-flex items-center rounded-lg bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B365D]"
            >
              Jelajahi Berita
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Like;
