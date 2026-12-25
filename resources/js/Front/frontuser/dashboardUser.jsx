import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Eye, Heart, MessageSquare } from "lucide-react";
import api from "../../api";
import NavbarUser from "../navbarUser";
import Footer from "../../components/footer";

const estimateReadTime = (a) => {
  const text = a.content || [a.para1, a.para2, a.para3, a.para4].filter(Boolean).join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const toList = (res) =>
  Array.isArray(res?.data?.data) ? res.data.data : res?.data?.data?.data || [];

const articleUrl = (item) => `/artikel/${item.slug || item.id}`;

const formatIndoDate = () =>
  new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

const DashboardUser = () => {
  const [artikels, setArtikels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Inkel — IndonesiaArtikel";
    api
      .get("/api/indexartikel")
      .then((res) => setArtikels(toList(res)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const lead = artikels[0] || null;
  const secondary = artikels[1] || null;
  const wireList = artikels.slice(2, 4);
  const editorialPicks = artikels.slice(4, 7);
  const remaining = artikels.slice(7);

  const mostRead = [...artikels]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 transition-colors">
      <NavbarUser />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        <div className="border-y border-slate-900/15 dark:border-slate-800 py-2.5 mb-8 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
          <span>{formatIndoDate()}</span>
          <span className="hidden sm:inline text-[#1B365D] dark:text-[#60C1E5]">
            Edisi Digital • Jurnalisme Independen IndonesiaArtikel
          </span>
          <Link
            to="/artikel"
            className="inline-flex items-center gap-1 text-[#005A9C] dark:text-[#60C1E5] hover:underline"
          >
            Indeks Lengkap
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-28 text-center text-sm text-slate-400">
            Menyiapkan edisi hari ini...
          </div>
        ) : !lead ? (
          <div className="py-24 text-center text-sm text-slate-500">
            Belum ada artikel yang diterbitkan.
          </div>
        ) : (
          <div className="space-y-16">
            <section className="grid gap-8 lg:grid-cols-12 items-start">
              <article className="lg:col-span-7 lg:pr-8 lg:border-r border-slate-200 dark:border-slate-800">
                <Link to={articleUrl(lead)} className="group block space-y-5">
                  <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em]">
                    <span className="text-[#005A9C] dark:text-[#60C1E5]">
                      {lead.kategori}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">/</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      Laporan Utama
                    </span>
                  </div>

                  <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-[1.12] tracking-tight text-[#1B365D] dark:text-white group-hover:text-[#005A9C] dark:group-hover:text-[#60C1E5] transition-colors">
                    {lead.judul}
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lead.excerpt || lead.para1}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Oleh {lead.penulis}
                    </span>
                    <span>{lead.tgl}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {estimateReadTime(lead)} menit baca
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5" />
                      {(lead.views || 0).toLocaleString("id-ID")}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5" />
                      {lead.likes_count || 0}
                    </span>
                  </div>

                  <figure className="aspect-[16/10] overflow-hidden rounded-sm bg-slate-200 dark:bg-slate-800">
                    <img
                      src={lead.image}
                      alt={lead.judul}
                      className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    />
                  </figure>
                </Link>
              </article>

              <div className="lg:col-span-5 flex flex-col divide-y divide-slate-200 dark:divide-slate-800">
                {secondary && (
                  <article className="pb-7">
                    <Link to={articleUrl(secondary)} className="group block space-y-3.5">
                      <figure className="aspect-[16/9] overflow-hidden rounded-sm bg-slate-200 dark:bg-slate-800">
                        <img
                          src={secondary.image}
                          alt={secondary.judul}
                          className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </figure>
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                        <span className="text-[#005A9C] dark:text-[#60C1E5]">
                          {secondary.kategori}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">•</span>
                        <span className="text-slate-500 dark:text-slate-400 font-medium normal-case tracking-normal">
                          {estimateReadTime(secondary)} mnt baca
                        </span>
                      </div>
                      <h2 className="font-serif text-2xl font-bold leading-snug text-[#1B365D] dark:text-white group-hover:text-[#005A9C] dark:group-hover:text-[#60C1E5] transition-colors">
                        {secondary.judul}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {secondary.excerpt || secondary.para1}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium">{secondary.penulis}</span>
                        <span className="inline-flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" /> {secondary.views || 0}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageSquare className="h-3.5 w-3.5" /> {secondary.komentars_count || 0}
                        </span>
                      </div>
                    </Link>
                  </article>
                )}

                {wireList.map((item) => (
                  <article key={item.id} className="py-6 first:pt-0 last:pb-0">
                    <Link to={articleUrl(item)} className="group flex gap-4 items-start">
                      <div className="flex-1 space-y-1.5 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#005A9C] dark:text-[#60C1E5]">
                          {item.kategori}
                        </span>
                        <h3 className="font-serif text-lg font-bold leading-snug text-[#1B365D] dark:text-white group-hover:text-[#005A9C] dark:group-hover:text-[#60C1E5] transition-colors line-clamp-2">
                          {item.judul}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.penulis} — {item.tgl}
                        </p>
                      </div>
                      <div className="w-24 h-20 shrink-0 overflow-hidden rounded-sm bg-slate-200 dark:bg-slate-800">
                        <img
                          src={item.image}
                          alt={item.judul}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            {editorialPicks.length > 0 && (
              <section className="border-t-2 border-[#1B365D] dark:border-slate-700 pt-6 space-y-6">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1B365D] dark:text-[#60C1E5]">
                    Pilihan Redaksi
                  </h2>
                  <span className="text-xs text-slate-400">
                    Liputan mendalam minggu ini
                  </span>
                </div>

                <div className="grid gap-8 md:grid-cols-3 md:divide-x divide-slate-200 dark:divide-slate-800">
                  {editorialPicks.map((item, idx) => (
                    <article
                      key={item.id}
                      className={idx > 0 ? "md:pl-8" : ""}
                    >
                      <Link to={articleUrl(item)} className="group block space-y-3.5">
                        <figure className="aspect-[16/10] overflow-hidden rounded-sm bg-slate-200 dark:bg-slate-800">
                          <img
                            src={item.image}
                            alt={item.judul}
                            className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </figure>
                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="font-bold uppercase tracking-[0.14em] text-[#005A9C] dark:text-[#60C1E5]">
                            {item.kategori}
                          </span>
                          <span className="text-slate-300 dark:text-slate-700">/</span>
                          <span className="text-slate-500 dark:text-slate-400">
                            {estimateReadTime(item)} mnt
                          </span>
                        </div>
                        <h3 className="font-serif text-xl font-bold leading-snug text-[#1B365D] dark:text-white group-hover:text-[#005A9C] dark:group-hover:text-[#60C1E5] transition-colors line-clamp-2">
                          {item.judul}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                          {item.excerpt || item.para1}
                        </p>
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
                          <span>{item.penulis}</span>
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3.5 w-3.5" /> {item.views || 0}
                          </span>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <section className="border-t-2 border-[#1B365D] dark:border-slate-700 pt-6 grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1B365D] dark:text-[#60C1E5]">
                    Sorotan Lainnya
                  </h2>
                  <Link
                    to="/artikel"
                    className="text-xs font-semibold text-[#005A9C] dark:text-[#60C1E5] hover:underline"
                  >
                    Lihat semua arsip
                  </Link>
                </div>

                {remaining.length > 0 ? (
                  <div className="divide-y divide-slate-200 dark:divide-slate-800">
                    {remaining.map((item) => (
                      <Link
                        key={item.id}
                        to={articleUrl(item)}
                        className="group py-6 first:pt-0 flex flex-col sm:flex-row gap-5"
                      >
                        <div className="sm:w-48 shrink-0 aspect-[16/10] overflow-hidden rounded-sm bg-slate-200 dark:bg-slate-800">
                          <img
                            src={item.image}
                            alt={item.judul}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="font-bold uppercase tracking-[0.14em] text-[#005A9C] dark:text-[#60C1E5]">
                              {item.kategori}
                            </span>
                            <span className="text-slate-300 dark:text-slate-700">/</span>
                            <span className="text-slate-500 dark:text-slate-400">{item.tgl}</span>
                          </div>
                          <h3 className="font-serif text-xl font-bold leading-snug text-[#1B365D] dark:text-white group-hover:text-[#005A9C] dark:group-hover:text-[#60C1E5] transition-colors">
                            {item.judul}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {item.excerpt || item.para1}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                            <span>{item.penulis}</span>
                            <span className="inline-flex items-center gap-1">
                              <Eye className="h-3.5 w-3.5" /> {item.views || 0}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Heart className="h-3.5 w-3.5" /> {item.likes_count || 0}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    Seluruh edisi terbaru sudah tampil di halaman muka. Buka{" "}
                    <Link to="/artikel" className="text-[#005A9C] font-semibold hover:underline">
                      Indeks Berita
                    </Link>{" "}
                    untuk menjelajahi arsip berdasarkan kanal.
                  </p>
                )}
              </div>

              <aside className="lg:col-span-5 lg:pl-10 lg:border-l border-slate-200 dark:border-slate-800 space-y-5">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1B365D] dark:text-[#60C1E5]">
                  Paling Banyak Dibaca
                </h2>

                <ol className="divide-y divide-slate-200 dark:divide-slate-800">
                  {mostRead.map((item, idx) => (
                    <li key={item.id} className="py-4 first:pt-0">
                      <Link
                        to={articleUrl(item)}
                        className="group flex items-baseline gap-4"
                      >
                        <span className="font-serif text-2xl font-bold text-slate-300 dark:text-slate-700 group-hover:text-[#005A9C] dark:group-hover:text-[#60C1E5] w-8 shrink-0 transition-colors">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <h3 className="font-serif text-base font-bold leading-snug text-[#1B365D] dark:text-white group-hover:text-[#005A9C] dark:group-hover:text-[#60C1E5] transition-colors">
                            {item.judul}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {item.kategori} • {(item.views || 0).toLocaleString("id-ID")} kali dibaca
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </aside>
            </section>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default DashboardUser;
