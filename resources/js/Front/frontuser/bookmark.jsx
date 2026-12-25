import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Trash2, Calendar, User } from "lucide-react";
import api from "../../api";
import NavbarUser from "../navbarUser";
import Footer from "../../components/footer";
import { getBookmarkIds, toggleBookmark } from "../../utils/bookmarks";

const toList = (res) =>
  Array.isArray(res?.data?.data) ? res.data.data : res?.data?.data?.data || [];

const BookmarkPage = () => {
  const [articles, setArticles] = useState([]);
  const [ids, setIds] = useState(() => getBookmarkIds());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/indexartikel")
      .then((res) => setArticles(toList(res)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const saved = articles.filter((a) => ids.includes(String(a.id)));

  const handleRemove = (id) => {
    toggleBookmark(id);
    setIds(getBookmarkIds());
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-[#1B365D] dark:text-slate-100 transition-colors">
      <NavbarUser />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="border-b border-[#60C1E5]/30 dark:border-slate-800 pb-4 flex items-center gap-2.5">
          <Bookmark className="h-6 w-6 text-[#005A9C] dark:text-[#60C1E5] fill-current" />
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#1B365D] dark:text-white">
              Bacaan Tersimpan
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Artikel yang Anda simpan untuk dibaca nanti ({saved.length}).
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-slate-400">
            Memuat daftar simpanan...
          </div>
        ) : saved.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {saved.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-[#60C1E5]/30 dark:border-slate-800 shadow-sm flex flex-col"
              >
                <Link to={`/artikel/detail/${item.id}`} className="aspect-[16/10] overflow-hidden block">
                  <img
                    src={item.image}
                    alt={item.judul}
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="inline-block rounded-md bg-[#A0E0EF]/35 dark:bg-slate-800 px-2 py-0.5 text-xs font-semibold text-[#005A9C] dark:text-[#60C1E5]">
                      {item.kategori || "Berita"}
                    </span>
                    <Link
                      to={`/artikel/detail/${item.id}`}
                      className="block text-base font-bold text-[#1B365D] dark:text-white hover:text-[#005A9C] line-clamp-2"
                    >
                      {item.judul}
                    </Link>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3.5 w-3.5" />
                      {item.penulis}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.tgl}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        className="text-red-500 hover:text-red-700"
                        title="Hapus dari simpanan"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#60C1E5]/30 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Belum ada artikel yang disimpan.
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

export default BookmarkPage;
