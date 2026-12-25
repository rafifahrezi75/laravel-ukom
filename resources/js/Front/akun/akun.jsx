import { useState, useEffect } from "react";
import { RefreshCw } from "lucide-react";
import api from "../../api";
import Pagination from "../../components/pagination";
import AdminLayout from "../AdminLayout";

const Akun = () => {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchDataUsers = async (page = currentPage) => {
    setLoading(true);
    try {
      const response = await api.get(`/api/users?page=${page}`);
      const meta = response.data.data;
      setUsers(meta.data || []);
      setTotalPages(meta.last_page || 1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataUsers(currentPage);
  }, [currentPage]);

  return (
    <AdminLayout
      title="Pengguna"
      description="Daftar akun admin dan pembaca yang terdaftar di sistem."
      actions={
        <button
          type="button"
          onClick={() => fetchDataUsers(currentPage)}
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
                <th className="px-6 py-3.5">Nama</th>
                <th className="px-6 py-3.5">Email</th>
                <th className="px-6 py-3.5">Peran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {loading ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-zinc-400">
                    Memuat data pengguna...
                  </td>
                </tr>
              ) : users.length > 0 ? (
                users.map((u) => (
                  <tr key={u.id} className="hover:bg-[#A0E0EF]/15 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#A0E0EF]/30 text-xs font-semibold text-zinc-700">
                          {(u.name || "U").slice(0, 1).toUpperCase()}
                        </span>
                        <span className="font-medium text-[#1B365D]">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-600">{u.email}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                          u.role === "admin"
                            ? "bg-[#005A9C] text-white ring-zinc-900"
                            : "bg-zinc-50 text-zinc-700 ring-zinc-200"
                        }`}
                      >
                        {u.role || "user"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-zinc-400">
                    Belum ada pengguna terdaftar.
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

export default Akun;
