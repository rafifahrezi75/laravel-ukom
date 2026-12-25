import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, ImageIcon, Heading2, Quote } from "lucide-react";
import api from "../../api";
import AdminLayout from "../AdminLayout";
import ArticleContent from "../../components/ArticleContent";
import { useToast } from "../../components/Toast";

const inputClass =
  "flex w-full rounded-md border border-[#60C1E5]/40 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#005A9C] focus:ring-offset-1";

const ArtikelCreate = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const [image, setImage] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [judul, setJudul] = useState("");
  const [idkategori, setIdKategori] = useState("");
  const [tgl, setTgl] = useState("");
  const [penulis, setPenulis] = useState("");
  const [status, setStatus] = useState("1");
  const [isPublished, setIsPublished] = useState(true);
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [kategoris, setKategoris] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setTgl(new Date().toISOString().slice(0, 10));
    api.get("/api/indexkategori").then((res) => {
      setKategoris(res.data.data || []);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    setImage(file || "");
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(file ? URL.createObjectURL(file) : "");
  };

  const insertSnippet = (snippet) => {
    setContent((prev) => (prev ? `${prev}\n\n${snippet}` : snippet));
  };

  const selectedKategoriName =
    kategoris.find((k) => String(k.id) === String(idkategori))?.kategori || "Kategori";

  const storeArtikel = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("image", image);
    formData.append("judul", judul);
    formData.append("idkategori", idkategori);
    formData.append("tgl", tgl);
    formData.append("penulis", penulis);
    formData.append("status", status);
    formData.append("is_published", isPublished ? "1" : "0");
    formData.append("excerpt", excerpt);
    formData.append("content", content);

    await api
      .post("/api/artikels", formData)
      .then(() => {
        toast.success(
          isPublished ? "Artikel berhasil dipublikasikan!" : "Artikel disimpan sebagai Draft."
        );
        navigate("/admin/artikel");
      })
      .catch((error) => {
        setErrors(error.response?.data || {});
      });
  };

  return (
    <AdminLayout
      title="Tulis Artikel Baru"
      description="Editor bebas multi-paragraf dengan dukungan subjudul, kutipan, status draft, dan pratinjau langsung."
      actions={
        <Link
          to="/admin/artikel"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#60C1E5]/40 bg-white px-3 py-2 text-xs font-medium text-[#1B365D] shadow-sm hover:bg-[#A0E0EF]/20 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali
        </Link>
      }
    >
      <div className="grid gap-6 xl:grid-cols-12 items-start">
        <div className="xl:col-span-7 rounded-xl border border-[#60C1E5]/35 bg-white p-6 shadow-sm">
          <form onSubmit={storeArtikel} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-sm font-medium text-[#1B365D]">Judul Berita</label>
                <input
                  type="text"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  placeholder="Masukkan judul artikel"
                  className={inputClass}
                />
                {errors.judul && <p className="text-xs text-red-600">{errors.judul[0]}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[#1B365D]">Kategori</label>
                <select
                  value={idkategori}
                  onChange={(e) => setIdKategori(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Pilih Kategori</option>
                  {kategoris.map((kat) => (
                    <option key={kat.id} value={kat.id}>
                      {kat.kategori}
                    </option>
                  ))}
                </select>
                {errors.idkategori && (
                  <p className="text-xs text-red-600">{errors.idkategori[0]}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[#1B365D]">Penempatan</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className={inputClass}
                >
                  <option value="1">Laporan Utama</option>
                  <option value="2">Pilihan Editor</option>
                  <option value="3">Berita Terbaru</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[#1B365D]">Penulis</label>
                <input
                  type="text"
                  value={penulis}
                  onChange={(e) => setPenulis(e.target.value)}
                  placeholder="Nama penulis"
                  className={inputClass}
                />
                {errors.penulis && <p className="text-xs text-red-600">{errors.penulis[0]}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[#1B365D]">Tanggal</label>
                <input
                  type="date"
                  value={tgl}
                  onChange={(e) => setTgl(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-sm font-medium text-[#1B365D]">Gambar Utama</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className={inputClass}
                />
                {errors.image && <p className="text-xs text-red-600">{errors.image[0]}</p>}
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-sm font-medium text-[#1B365D]">
                  Ringkasan / Excerpt (opsional)
                </label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu berita (otomatis dibuat jika dikosongkan)"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-[#1B365D]">Isi Artikel</label>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => insertSnippet("## Subjudul Baru")}
                    className="inline-flex items-center gap-1 rounded border border-[#60C1E5]/40 px-2 py-1 text-[11px] font-medium text-[#005A9C] hover:bg-[#A0E0EF]/25"
                  >
                    <Heading2 className="h-3.5 w-3.5" /> Subjudul
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSnippet('> "Tulis kutipan narasumber di sini."')}
                    className="inline-flex items-center gap-1 rounded border border-[#60C1E5]/40 px-2 py-1 text-[11px] font-medium text-[#005A9C] hover:bg-[#A0E0EF]/25"
                  >
                    <Quote className="h-3.5 w-3.5" /> Kutipan
                  </button>
                </div>
              </div>
              <textarea
                rows={12}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Pisahkan antar paragraf dengan baris kosong. Gunakan ## untuk subjudul dan > untuk kutipan."
                className={`${inputClass} leading-relaxed`}
              />
              {errors.content && <p className="text-xs text-red-600">{errors.content[0]}</p>}
            </div>

            <label className="inline-flex items-center gap-2 text-sm text-[#1B365D] cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="rounded border-slate-300 text-[#005A9C] focus:ring-[#005A9C]"
              />
              <span>Publikasikan langsung (hapus centang untuk simpan sebagai Draft)</span>
            </label>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-md bg-[#005A9C] px-4 py-2 text-sm font-medium text-white shadow hover:bg-[#1B365D] transition-colors"
              >
                {isPublished ? "Publikasikan Artikel" : "Simpan sebagai Draft"}
              </button>
              <Link
                to="/admin/artikel"
                className="inline-flex items-center justify-center rounded-md border border-[#60C1E5]/40 bg-white px-4 py-2 text-sm font-medium text-[#1B365D] hover:bg-[#A0E0EF]/20 transition-colors"
              >
                Batal
              </Link>
            </div>
          </form>
        </div>

        <div className="xl:col-span-5 xl:sticky xl:top-20 rounded-xl border border-[#60C1E5]/35 bg-white overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-[#60C1E5]/25 bg-[#A0E0EF]/20 flex items-center justify-between text-xs font-semibold text-[#1B365D]">
            <span className="inline-flex items-center gap-2">
              <Eye className="h-4 w-4 text-[#005A9C]" />
              Pratinjau Langsung
            </span>
            <span
              className={`rounded px-2 py-0.5 text-[11px] ${
                isPublished
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {isPublished ? "Terbit" : "Draft"}
            </span>
          </div>
          {previewUrl ? (
            <img src={previewUrl} alt="Preview" className="w-full h-52 object-cover" />
          ) : (
            <div className="w-full h-44 bg-slate-100 flex flex-col items-center justify-center text-slate-400 gap-2">
              <ImageIcon className="h-8 w-8" />
              <span className="text-xs">Pilih gambar untuk pratinjau</span>
            </div>
          )}
          <div className="p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded bg-[#005A9C] px-2 py-0.5 font-semibold text-white">
                {selectedKategoriName}
              </span>
              <span className="text-slate-400">{tgl}</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1B365D] leading-snug">
              {judul || "Judul berita akan tampil di sini..."}
            </h3>
            <p className="text-xs text-slate-500">Oleh {penulis || "Nama Penulis"}</p>
            <div className="pt-2 border-t border-slate-100">
              {content.trim() ? (
                <ArticleContent artikel={{ content }} sizeClass="text-sm" />
              ) : (
                <p className="text-sm text-slate-400 italic">
                  Isi artikel akan tampil terformat di sini...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ArtikelCreate;
