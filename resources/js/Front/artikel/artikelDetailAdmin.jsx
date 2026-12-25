import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Calendar, User } from "lucide-react";
import api from "../../api";
import AdminLayout from "../AdminLayout";
import ArticleContent from "../../components/ArticleContent";

const ArtikelDetailAdmin = () => {
  const { id } = useParams();
  const [artikel, setArtikel] = useState(null);

  useEffect(() => {
    api.get(`/api/artikels/${id}?preview=1`).then((res) => {
      setArtikel(res.data.data);
    });
  }, [id]);

  return (
    <AdminLayout
      title="Detail Artikel"
      description="Pratinjau konten artikel yang dipublikasikan."
      actions={
        <>
          <Link
            to="/admin/artikel"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#60C1E5]/35 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm hover:bg-[#A0E0EF]/30 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali
          </Link>
          <Link
            to={`/admin/artikel/edit/${id}`}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#005A9C] px-3.5 py-2 text-xs font-medium text-white shadow hover:bg-[#1B365D] transition-colors"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit Artikel
          </Link>
        </>
      }
    >
      {!artikel ? (
        <div className="rounded-xl border border-[#60C1E5]/35 bg-white p-12 text-center text-sm text-zinc-400">
          Memuat detail artikel...
        </div>
      ) : (
        <article className="max-w-4xl rounded-xl border border-[#60C1E5]/35 bg-white overflow-hidden shadow-sm">
          {artikel.image && (
            <img
              src={artikel.image}
              alt={artikel.judul}
              className="w-full h-72 sm:h-96 object-cover border-b border-[#60C1E5]/35"
            />
          )}
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
              <span className="inline-flex items-center rounded-md bg-[#A0E0EF]/30 px-2.5 py-0.5 font-medium text-zinc-800">
                {artikel.kategori}
              </span>
              <span className="inline-flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                {artikel.penulis}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {artikel.tgl}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#1B365D]">
              {artikel.judul}
            </h1>

            <ArticleContent artikel={artikel} sizeClass="text-sm" />
          </div>
        </article>
      )}
    </AdminLayout>
  );
};

export default ArtikelDetailAdmin;
