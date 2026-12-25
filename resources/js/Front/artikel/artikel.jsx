import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, RefreshCw, Eye, Pencil, Trash2, Search } from "lucide-react";
import Swal from "sweetalert2";
import api from "../../api";
import Pagination from "../../components/pagination";
import AdminLayout from "../AdminLayout";
import { useToast } from "../../components/Toast";

const statusBadge = (status) => {
  if (Number(status) === 1) {
    return (
      <span className="inline-flex items-center rounded-md bg-[#005A9C] px-2 py-0.5 text-xs font-medium text-white">
        Utama
      </span>
    );
  }
  if (Number(status) === 2) {
    return (
      <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
        Pilihan
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-md bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-600/20">
      Terbaru
    </span>
  );
};

const Artikel = () => {
  const toast = useToast();
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState("");
  const [kategoris, setKategoris] = useState([]);
  const [artikels, setArtikels] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/indexkategori").then((res) => {
      setKategoris(res.data.data || []);
    });
  }, []);

  const fetchDataArtikels = async (page = currentPage) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ all: "1", page: String(page) });
      if (search.trim()) params.set("q", search.trim());
      if (filterKategori) params.set("kategori", filterKategori);
      const response = await api.get(`/api/artikels?${params.toString()}`);
      const meta = response.data.data;
      setArtikels(meta.data || []);
      setTotalPages(meta.last_page || 1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataArtikels(currentPage);
  }, [currentPage, filterKategori]);

  const deleteArtikel = async (id) => {
    const confirm = await Swal.fire({
      title: "Hapus artikel?",
      text: "Artikel yang dihapus tidak dapat dikembalikan.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });
    if (!confirm.isConfirmed) return;

    await api.delete(`/api/artikels/${id}`);
    fetchDataArtikels(currentPage);
    toast.success("Artikel berhasil dihapus.");
  };

  return (
    <AdminLayout
      title="Semua Artikel"
      description="Kelola artikel terbit, draft, pencarian SQL, dan statistik pembacaan."
      actions={
        <>
          <button
            type="button"
            onClick={() => fetchDataArtikels(currentPage)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#60C1E5]/35 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm hover:bg-[#A0E0EF]/30 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Muat Ulang
          </button>
          <Link
            to="/admin/artikel/create"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#005A9C] px-3.5 py-2 text-xs font-medium text-white shadow hover:bg-[#1B365D] transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Tulis Artikel
          </Link>
        </>
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setCurrentPage(1);
          fetchDataArtikels(1);
        }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1 max-w-sm">
          <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul atau penulis (Enter)..."
            className="flex h-9 w-full rounded-md border border-[#60C1E5]/35 bg-white pl-9 pr-3 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
          />
        </div>
        <select
          value={filterKategori}
          onChange={(e) => {
            setFilterKategori(e.target.value);
            setCurrentPage(1);
          }}
          className="h-9 rounded-md border border-[#60C1E5]/35 bg-white px-3 text-sm text-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
        >
          <option value="">Semua Kategori</option>
          {kategoris.map((kat) => (
            <option key={kat.id} value={kat.kategori}>
              {kat.kategori}
            </option>
          ))}
        </select>
      </form>

      <div className="rounded-xl border border-[#60C1E5]/35 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-[#60C1E5]/35 bg-[#A0E0EF]/20 text-xs font-medium text-zinc-500">
              <tr>
                <th className="px-4 py-3.5 w-20">Foto</th>
                <th className="px-4 py-3.5">Judul &amp; Penulis</th>
                <th className="px-4 py-3.5">Kategori</th>
                <th className="px-4 py-3.5">Views</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-400">
                    Memuat data artikel...
                  </td>
                </tr>
              ) : artikels.length > 0 ? (
                artikels.map((item) => (
                  <tr key={item.id} className="hover:bg-[#A0E0EF]/15 transition-colors">
                    <td className="px-4 py-3">
                      <img
                        src={item.image}
                        alt={item.judul}
                        className="h-12 w-16 rounded-md object-cover border border-[#60C1E5]/35"
                      />
                    </td>
                    <td className="px-4 py-3 max-w-md">
                      <p className="font-medium text-[#1B365D] line-clamp-1">{item.judul}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {item.penulis} • {item.tgl}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-md bg-[#A0E0EF]/30 px-2 py-0.5 text-xs font-medium text-zinc-700">
                        {item.kategori}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold text-zinc-600">
                      {(item.views || 0).toLocaleString("id-ID")}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {statusBadge(item.status)}
                        {item.is_published === false && (
                          <span className="inline-flex items-center rounded-md bg-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700">
                            Draft
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/admin/artikel/detail/${item.id}`}
                          className="inline-flex items-center justify-center rounded-md border border-[#60C1E5]/35 bg-white p-1.5 text-zinc-600 hover:bg-[#A0E0EF]/30 hover:text-[#1B365D]"
                          title="Detail"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          to={`/admin/artikel/edit/${item.id}`}
                          className="inline-flex items-center justify-center rounded-md border border-[#60C1E5]/35 bg-white p-1.5 text-zinc-600 hover:bg-[#A0E0EF]/30 hover:text-[#1B365D]"
                          title="Edit"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => deleteArtikel(item.id)}
                          className="inline-flex items-center justify-center rounded-md border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
                          title="Hapus"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-400">
                    Tidak ada artikel ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-end">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            handlePageClick={setCurrentPage}
          />
        </div>
      )}
    </AdminLayout>
  );
};

export default Artikel;
