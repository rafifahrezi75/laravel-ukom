import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { RefreshCw, CheckCircle2, Trash2, Search } from "lucide-react";
import Swal from "sweetalert2";
import api from "../../api";
import Pagination from "../../components/pagination";
import AdminLayout from "../AdminLayout";

const komentarStatusBadge = (status) => {
  const s = Number(status);
  if (s === 3 || s === 1) {
    return (
      <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
        Disetujui
      </span>
    );
  }
  if (s === 2) {
    return (
      <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
        Menunggu
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/20">
      Pending / Ditolak
    </span>
  );
};

const Komentar = () => {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [komentars, setKomentars] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchDataKomentars = async (page = currentPage) => {
    setLoading(true);
    try {
      const response = await api.get(`/api/komentars?page=${page}`);
      const meta = response.data.data;
      setKomentars(meta.data || []);
      setTotalPages(meta.last_page || 1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataKomentars(currentPage);
  }, [currentPage]);

  const deleteKomentar = async (id) => {
    const confirm = await Swal.fire({
      title: "Hapus komentar?",
      text: "Komentar yang dihapus tidak dapat dikembalikan.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });
    if (!confirm.isConfirmed) return;

    await api.delete(`/api/komentars/${id}`);
    fetchDataKomentars(currentPage);
    Swal.fire("Berhasil!", "Data komentar berhasil dihapus.", "success");
  };

  const filtered = komentars.filter((item) => {
    const matchSearch =
      !search ||
      item.komentar?.toLowerCase().includes(search.toLowerCase()) ||
      item.name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      !filterStatus || String(item.statuskomen) === String(filterStatus);
    return matchSearch && matchStatus;
  });

  return (
    <AdminLayout
      title="Komentar"
      description="Moderasi komentar pembaca pada setiap artikel berita."
      actions={
        <button
          type="button"
          onClick={() => fetchDataKomentars(currentPage)}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#60C1E5]/35 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm hover:bg-[#A0E0EF]/30 transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Muat Ulang
        </button>
      }
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari isi komentar atau nama..."
            className="flex h-9 w-full rounded-md border border-[#60C1E5]/35 bg-white pl-9 pr-3 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="h-9 rounded-md border border-[#60C1E5]/35 bg-white px-3 text-sm text-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
        >
          <option value="">Semua Status</option>
          <option value="1">Disetujui (1)</option>
          <option value="2">Menunggu (2)</option>
          <option value="3">Disetujui (3)</option>
          <option value="0">Pending / Ditolak (0)</option>
        </select>
      </div>

      <div className="rounded-xl border border-[#60C1E5]/35 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-[#60C1E5]/35 bg-[#A0E0EF]/20 text-xs font-medium text-zinc-500">
              <tr>
                <th className="px-5 py-3.5">Pengguna</th>
                <th className="px-5 py-3.5">Komentar</th>
                <th className="px-5 py-3.5">Tanggal</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-zinc-400">
                    Memuat data komentar...
                  </td>
                </tr>
              ) : filtered.length > 0 ? (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#A0E0EF]/15 transition-colors">
                    <td className="px-5 py-4 font-medium text-[#1B365D] whitespace-nowrap">
                      {item.name || `User #${item.iduser}`}
                    </td>
                    <td className="px-5 py-4 text-zinc-600 max-w-md">
                      <p className="line-clamp-2">{item.komentar}</p>
                    </td>
                    <td className="px-5 py-4 text-zinc-500 whitespace-nowrap">
                      {item.tglkomen}
                    </td>
                    <td className="px-5 py-4">{komentarStatusBadge(item.statuskomen)}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/admin/komentar/aprove/${item.id}`}
                          className="inline-flex items-center gap-1 rounded-md border border-[#60C1E5]/35 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-[#A0E0EF]/30"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Moderasi
                        </Link>
                        <button
                          type="button"
                          onClick={() => deleteKomentar(item.id)}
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
                  <td colSpan={5} className="px-6 py-12 text-center text-zinc-400">
                    Belum ada komentar.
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

export default Komentar;
