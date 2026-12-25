import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, RefreshCw, Pencil, Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import api from "../../api";
import Pagination from "../../components/pagination";
import AdminLayout from "../AdminLayout";

const Kategori = () => {
  const [loading, setLoading] = useState(true);
  const [kategoris, setKategoris] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchDataKategoris = async (page = currentPage) => {
    setLoading(true);
    try {
      const response = await api.get(`/api/kategoris?page=${page}`);
      const meta = response.data.data;
      setKategoris(meta.data || []);
      setTotalPages(meta.last_page || 1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataKategoris(currentPage);
  }, [currentPage]);

  const deleteKategori = async (id) => {
    const confirm = await Swal.fire({
      title: "Hapus kategori?",
      text: "Data kategori yang dihapus tidak dapat dikembalikan.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });
    if (!confirm.isConfirmed) return;

    await api.delete(`/api/kategoris/${id}`);
    fetchDataKategoris(currentPage);
    Swal.fire("Berhasil!", "Data kategori berhasil dihapus.", "success");
  };

  return (
    <AdminLayout
      title="Kategori"
      description="Kelola daftar kategori berita yang tersedia di portal."
      actions={
        <>
          <button
            type="button"
            onClick={() => fetchDataKategoris(currentPage)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#60C1E5]/35 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm hover:bg-[#A0E0EF]/30 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Muat Ulang
          </button>
          <Link
            to="/admin/kategoris/create"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#005A9C] px-3.5 py-2 text-xs font-medium text-white shadow hover:bg-[#1B365D] transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Kategori
          </Link>
        </>
      }
    >
      <div className="rounded-xl border border-[#60C1E5]/35 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-[#60C1E5]/35 bg-[#A0E0EF]/20 text-xs font-medium text-zinc-500">
              <tr>
                <th className="px-6 py-3.5">Nama Kategori</th>
                <th className="px-6 py-3.5 text-right w-40">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {loading ? (
                <tr>
                  <td colSpan={2} className="px-6 py-12 text-center text-zinc-400">
                    Memuat data kategori...
                  </td>
                </tr>
              ) : kategoris.length > 0 ? (
                kategoris.map((kat) => (
                  <tr key={kat.id} className="hover:bg-[#A0E0EF]/15 transition-colors">
                    <td className="px-6 py-4 font-medium text-[#1B365D]">
                      {kat.kategori}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`/admin/kategoris/edit/${kat.id}`}
                          className="inline-flex items-center gap-1 rounded-md border border-[#60C1E5]/35 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-[#A0E0EF]/30 transition-colors"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => deleteKategori(kat.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={2} className="px-6 py-12 text-center text-zinc-400">
                    Belum ada data kategori.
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

export default Kategori;
