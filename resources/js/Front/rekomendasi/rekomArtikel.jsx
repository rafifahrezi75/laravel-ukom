import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { RefreshCw, Eye, Pencil } from "lucide-react";
import api from "../../api";
import Pagination from "../../components/pagination";
import AdminLayout from "../AdminLayout";

const RekomArtikel = () => {
  const [artikels, setArtikels] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchDataArtikels = async (page = currentPage) => {
    setLoading(true);
    try {
      const response = await api.get(`/api/artikels?page=${page}`);
      const meta = response.data.data;
      setArtikels((meta.data || []).filter((a) => Number(a.status) === 2));
      setTotalPages(meta.last_page || 1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataArtikels(currentPage);
  }, [currentPage]);

  return (
    <AdminLayout
      title="Artikel Rekomendasi"
      description="Daftar berita pilihan yang direkomendasikan untuk pembaca."
      actions={
        <button
          type="button"
          onClick={() => fetchDataArtikels(currentPage)}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#60C1E5]/35 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm hover:bg-[#A0E0EF]/30 transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Muat Ulang
        </button>
      }
    >
      <div className="rounded-xl border border-[#60C1E5]/35 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-[#60C1E5]/35 bg-[#A0E0EF]/20 text-xs font-medium text-zinc-500">
              <tr>
                <th className="px-4 py-3.5 w-20">Foto</th>
                <th className="px-4 py-3.5">Judul & Penulis</th>
                <th className="px-4 py-3.5">Kategori</th>
                <th className="px-4 py-3.5">Tanggal</th>
                <th className="px-4 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-zinc-400">
                    Memuat data...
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
                      <p className="text-xs text-zinc-500 mt-0.5">{item.penulis}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-md bg-[#A0E0EF]/30 px-2 py-0.5 text-xs font-medium text-zinc-700">
                        {item.kategori}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-zinc-500 whitespace-nowrap">{item.tgl}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/admin/artikel/detail/${item.id}`}
                          className="inline-flex items-center justify-center rounded-md border border-[#60C1E5]/35 bg-white p-1.5 text-zinc-600 hover:bg-[#A0E0EF]/30 hover:text-[#1B365D]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          to={`/admin/artikel/edit/${item.id}`}
                          className="inline-flex items-center justify-center rounded-md border border-[#60C1E5]/35 bg-white p-1.5 text-zinc-600 hover:bg-[#A0E0EF]/30 hover:text-[#1B365D]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-zinc-400">
                    Belum ada artikel rekomendasi.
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

export default RekomArtikel;
