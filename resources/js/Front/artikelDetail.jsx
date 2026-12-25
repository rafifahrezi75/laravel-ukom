import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Eye,
  Heart,
  Share2,
  Check,
  MessageSquare,
  Send,
  Bookmark,
  Flame,
} from "lucide-react";
import api from "../api";
import NavbarUser from "./navbarUser";
import Footer from "../components/footer";
import ArticleContent from "../components/ArticleContent";
import { useToast } from "../components/Toast";
import { isBookmarked, toggleBookmark } from "../utils/bookmarks";

const estimateReadTime = (a) => {
  if (!a) return 1;
  const text = a.content || [a.para1, a.para2, a.para3, a.para4].filter(Boolean).join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const toList = (res) =>
  Array.isArray(res?.data?.data) ? res.data.data : res?.data?.data?.data || [];

const FONT_SIZES = ["text-sm", "text-base", "text-lg", "text-xl"];

const ArtikelDetail = () => {
  const { slug, id } = useParams();
  const identifier = slug || id;
  const navigate = useNavigate();
  const toast = useToast();
  const token = localStorage.getItem("token");

  const [artikel, setArtikel] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [related, setRelated] = useState([]);
  const [popular, setPopular] = useState([]);
  const [komentars, setKomentars] = useState([]);
  const [likesCount, setLikesCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [fontIdx, setFontIdx] = useState(1);
  const [progress, setProgress] = useState(0);
  const [komentarText, setKomentarText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const loadDetail = () => {
    setLoading(true);
    setNotFound(false);
    window.scrollTo(0, 0);

    api
      .get(`/api/artikels/${identifier}`)
      .then((res) => {
        const d = res.data.data;
        setArtikel(d);
        setKomentars(d.comments || []);
        setLikesCount(d.likes_count || 0);
        setLiked(Boolean(d.liked_by_me));
        setSaved(isBookmarked(d.id));
        document.title = `${d.judul} — Inkel`;

        Promise.all([
          api
            .get(`/api/indexartikel?kategori=${encodeURIComponent(d.kategori || "")}`)
            .then((r) =>
              setRelated(toList(r).filter((a) => a.id !== d.id).slice(0, 3))
            )
            .catch(() => {}),
          api
            .get("/api/indexartikel?sort=popular")
            .then((r) =>
              setPopular(toList(r).filter((a) => a.id !== d.id).slice(0, 4))
            )
            .catch(() => {}),
        ]);
      })
      .catch(() => {
        setNotFound(true);
        document.title = "Artikel Tidak Ditemukan — Inkel";
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadDetail();
  }, [identifier]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Tautan artikel berhasil disalin.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info("Salin tautan dari bilah alamat browser Anda.");
    }
  };

  const handleToggleBookmark = () => {
    if (!artikel) return;
    const nextState = toggleBookmark(artikel.id);
    setSaved(nextState);
    toast.info(nextState ? "Disimpan ke Bacaan Tersimpan." : "Dihapus dari Bacaan Tersimpan.");
  };

  const handleToggleLike = async () => {
    if (!token) {
      toast.info("Silakan masuk terlebih dahulu untuk menyukai berita.");
      navigate("/login");
      return;
    }
    if (!artikel) return;

    const endpoint = liked ? "/api/unlike" : "/api/like";
    try {
      await api.post(endpoint, { idartikel: artikel.id });
      setLiked(!liked);
      setLikesCount((c) => Math.max(0, c + (liked ? -1 : 1)));
      toast.success(liked ? "Suka dibatalkan." : "Anda menyukai artikel ini.");
    } catch {
      toast.error("Gagal memproses suka.");
    }
  };

  const handleSubmitKomentar = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.info("Silakan masuk terlebih dahulu untuk berkomentar.");
      navigate("/login");
      return;
    }
    if (!komentarText.trim() || !artikel || submitting) return;

    setSubmitting(true);
    try {
      await api.post("/api/komentars", {
        idartikel: artikel.id,
        komentar: komentarText.trim(),
      });
      setKomentarText("");
      toast.success("Komentar Anda berhasil dikirim.");
      const res = await api.get(`/api/artikels/${artikel.slug || artikel.id}?preview=1`);
      setKomentars(res.data.data?.comments || []);
    } catch {
      toast.error("Gagal mengirim komentar. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <div
        className="fixed top-0 left-0 h-1 bg-[#005A9C] dark:bg-[#60C1E5] z-50 transition-all duration-100"
        style={{ width: `${progress}%` }}
      />

      <NavbarUser />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link
            to="/artikel"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005A9C] dark:text-[#60C1E5] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Indeks Berita
          </Link>
        </div>

        {loading ? (
          <div className="py-20 text-center text-sm text-slate-400">
            Memuat artikel...
          </div>
        ) : notFound || !artikel ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
            <h1 className="font-serif text-2xl font-bold text-[#1B365D] dark:text-white">
              Artikel Tidak Ditemukan
            </h1>
            <p className="text-sm text-slate-500">
              Artikel yang Anda cari tidak tersedia atau telah dihapus.
            </p>
            <Link
              to="/"
              className="inline-flex items-center rounded-lg bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white"
            >
              Kembali ke Beranda
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-10">
              <article className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <Link
                      to={`/artikel?kategori=${encodeURIComponent(artikel.kategori || "")}`}
                      className="rounded bg-[#005A9C] px-2.5 py-1 font-semibold uppercase tracking-wide text-white hover:bg-[#1B365D]"
                    >
                      {artikel.kategori}
                    </Link>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {estimateReadTime(artikel)} menit baca
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Eye className="h-3.5 w-3.5" />
                      {(artikel.views || 0).toLocaleString("id-ID")} dibaca
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Calendar className="h-3.5 w-3.5" />
                      {artikel.tgl}
                    </span>
                  </div>

                  <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight leading-[1.2] text-[#1B365D] dark:text-white">
                    {artikel.judul}
                  </h1>

                  {artikel.excerpt && (
                    <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                      {artikel.excerpt}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200/80 dark:border-slate-800 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1B365D] text-xs font-bold text-white">
                        {(artikel.penulis || "R").slice(0, 1).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#1B365D] dark:text-white">
                          {artikel.penulis}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Redaksi Inkel (IndonesiaArtikel)
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setFontIdx((i) => Math.max(0, i - 1))}
                          disabled={fontIdx === 0}
                          className="px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700 disabled:opacity-40"
                          title="Perkecil huruf"
                        >
                          A-
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFontIdx((i) => Math.min(FONT_SIZES.length - 1, i + 1))
                          }
                          disabled={fontIdx === FONT_SIZES.length - 1}
                          className="px-2.5 py-1.5 text-xs font-bold border-l border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700 disabled:opacity-40"
                          title="Perbesar huruf"
                        >
                          A+
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleToggleBookmark}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          saved
                            ? "bg-[#005A9C] text-white"
                            : "border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
                        <span>{saved ? "Tersimpan" : "Simpan"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleToggleLike}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          liked
                            ? "bg-rose-600 text-white hover:bg-rose-700"
                            : "border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <Heart className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`} />
                        <span>{likesCount}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleShare}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="h-3.5 w-3.5" />
                            <span>Bagikan</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {artikel.image && (
                  <figure className="rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-800">
                    <img
                      src={artikel.image}
                      alt={artikel.judul}
                      className="w-full max-h-[460px] object-cover"
                    />
                  </figure>
                )}

                <ArticleContent artikel={artikel} sizeClass={FONT_SIZES[fontIdx]} />
              </article>

              <section className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-[#005A9C] dark:text-[#60C1E5]" />
                  <h2 className="font-serif text-xl font-bold text-[#1B365D] dark:text-white">
                    Diskusi Pembaca ({komentars.length})
                  </h2>
                </div>

                <form onSubmit={handleSubmitKomentar} className="space-y-3">
                  <textarea
                    rows={3}
                    value={komentarText}
                    onChange={(e) => setKomentarText(e.target.value)}
                    placeholder={
                      token
                        ? "Tulis tanggapan Anda secara sopan dan konstruktif..."
                        : "Masuk terlebih dahulu untuk menulis komentar..."
                    }
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B365D] transition-colors disabled:opacity-60"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {submitting ? "Mengirim..." : "Kirim Komentar"}
                    </button>
                  </div>
                </form>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {komentars.length > 0 ? (
                    komentars.map((k) => (
                      <div key={k.id} className="py-4 flex gap-3">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-[#1B365D] dark:text-[#60C1E5]">
                          {(k.name || "P").slice(0, 1).toUpperCase()}
                        </span>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-semibold text-[#1B365D] dark:text-white">
                              {k.name || `Pembaca #${k.iduser}`}
                            </span>
                            <span className="text-slate-400">{k.tglkomen}</span>
                          </div>
                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {k.komentar}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-6 text-center text-sm text-slate-400">
                      Belum ada komentar. Jadilah yang pertama berkomentar!
                    </p>
                  )}
                </div>
              </section>

              {related.length > 0 && (
                <section className="space-y-4">
                  <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#1B365D] dark:text-[#60C1E5] border-b-2 border-[#1B365D] dark:border-slate-700 pb-2">
                    Berita Terkait
                  </h2>
                  <div className="grid gap-5 sm:grid-cols-3">
                    {related.map((item) => (
                      <Link
                        key={item.id}
                        to={`/artikel/${item.slug || item.id}`}
                        className="group rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col"
                      >
                        <div className="aspect-[16/10] overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.judul}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-4 space-y-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#005A9C] dark:text-[#60C1E5]">
                            {item.kategori}
                          </span>
                          <h3 className="font-serif text-sm font-bold leading-snug text-[#1B365D] dark:text-white group-hover:text-[#005A9C] line-clamp-2">
                            {item.judul}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 space-y-4">
                <div className="flex items-center gap-2 border-b-2 border-[#1B365D] dark:border-slate-700 pb-2.5">
                  <Flame className="h-4 w-4 text-[#005A9C] dark:text-[#60C1E5]" />
                  <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#1B365D] dark:text-[#60C1E5]">
                    Terpopuler
                  </h2>
                </div>

                <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 shadow-sm">
                  {popular.map((item, idx) => (
                    <Link
                      key={item.id}
                      to={`/artikel/${item.slug || item.id}`}
                      className="group flex items-start gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <span className="font-serif text-xl font-extrabold text-slate-300 dark:text-slate-700 group-hover:text-[#005A9C] leading-none w-7 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#005A9C] dark:text-[#60C1E5]">
                          {item.kategori}
                        </span>
                        <h3 className="font-serif text-sm font-bold leading-snug text-[#1B365D] dark:text-white group-hover:text-[#005A9C] line-clamp-2">
                          {item.judul}
                        </h3>
                        <div className="flex items-center gap-3 text-[11px] text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3 w-3" /> {(item.views || 0).toLocaleString("id-ID")}
                          </span>
                          <span className="inline-flex items-center gap-1 text-rose-500 font-medium">
                            <Heart className="h-3 w-3 fill-current" /> {item.likes_count || 0}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ArtikelDetail;
