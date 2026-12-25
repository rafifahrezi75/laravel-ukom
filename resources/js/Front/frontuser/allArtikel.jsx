import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Clock, Eye, Heart, MessageSquare, X } from "lucide-react";
import api from "../../api";
import NavbarUser from "../navbarUser";
import Footer from "../../components/footer";
import Pagination from "../../components/pagination";

const estimateReadTime = (a) => {
  const text = a.content || [a.para1, a.para2, a.para3, a.para4].filter(Boolean).join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const AllArtikel = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const qParam = searchParams.get("q") || "";
  const katParam = searchParams.get("kategori") || "";
  const sortParam = searchParams.get("sort") || "latest";

  const [artikels, setArtikels] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCurrentPage(1);
  }, [qParam, katParam, sortParam]);

  useEffect(() => {
    document.title = katParam
      ? `Kanal ${katParam} — Inkel`
      : qParam
      ? `Pencarian "${qParam}" — Inkel`
      : "Indeks Berita — Inkel";
  }, [katParam, qParam]);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    params.set("page", String(currentPage));
    params.set("per_page", "9");
    if (qParam) params.set("q", qParam);
    if (katParam) params.set("kategori", katParam);
    if (sortParam) params.set("sort", sortParam);

    api
      .get(`/api/artikels?${params.toString()}`)
      .then((res) => {
        const meta = res.data.data;
        setArtikels(meta.data || []);
        setTotalItems(meta.total || 0);
        setTotalPages(meta.last_page || 1);
      })
      .catch(() => setArtikels([]))
      .finally(() => setLoading(false));
  }, [currentPage, qParam, katParam, sortParam]);

  const updateFilter = (next) => {
    const merged = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([k, v]) => {
      if (v) merged.set(k, v);
      else merged.delete(k);
    });
    setSearchParams(merged);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 transition-colors">
      <NavbarUser />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-[#1B365D] dark:border-slate-700 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#005A9C] dark:text-[#60C1E5]">
              Arsip Redaksi
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#1B365D] dark:text-white mt-1">
              {katParam ? katParam : qParam ? `Pencarian: "${qParam}"` : "Indeks Berita"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Menampilkan {totalItems} artikel
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {(qParam || katParam) && (
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="inline-flex items-center gap-1 rounded border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" />
                Reset Filter
              </button>
            )}
            <select
              value={sortParam}
              onChange={(e) => updateFilter({ sort: e.target.value })}
              aria-label="Urutkan artikel"
              className="h-9 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
            >
              <option value="latest">Urutkan: Terbaru</option>
              <option value="popular">Urutkan: Terpopuler</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-sm text-slate-400">
            Memuat daftar artikel...
          </div>
        ) : artikels.length > 0 ? (
          <>
            <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {artikels.map((item) => (
                <Link
                  key={item.id}
                  to={`/artikel/${item.slug || item.id}`}
                  className="group flex flex-col border-b border-slate-200 dark:border-slate-800 pb-6"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-sm bg-slate-200 dark:bg-slate-800 mb-4">
                    <img
                      src={item.image}
                      alt={item.judul}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="font-bold uppercase tracking-wider text-[#005A9C] dark:text-[#60C1E5]">
                          {item.kategori}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">/</span>
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <Clock className="h-3 w-3" />
                          {estimateReadTime(item)} mnt
                        </span>
                      </div>
                      <h2 className="font-serif text-xl font-bold leading-snug text-[#1B365D] dark:text-white group-hover:text-[#005A9C] dark:group-hover:text-[#60C1E5] transition-colors line-clamp-2">
                        {item.judul}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {item.excerpt || item.para1}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2">
                      <span>{item.penulis}</span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" /> {item.views || 0}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Heart className="h-3.5 w-3.5" /> {item.likes_count || 0}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageSquare className="h-3.5 w-3.5" /> {item.komentars_count || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center pt-4">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  handlePageClick={setCurrentPage}
                />
              </div>
            )}
          </>
        ) : (
          <div className="border-y border-slate-200 dark:border-slate-800 py-16 text-center text-sm text-slate-500">
            Tidak ada artikel yang cocok dengan filter Anda.
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default AllArtikel;
