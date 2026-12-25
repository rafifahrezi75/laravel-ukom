import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Swal from "sweetalert2";
import api from "../../api";
import AdminLayout from "../AdminLayout";

const KategoriUpdate = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [kategori, setKategori] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    api.get(`/api/kategoris/${id}`).then((response) => {
      setKategori(response.data.data.kategori || "");
    });
  }, [id]);

  const updateKategori = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("kategori", kategori);
    formData.append("_method", "PUT");

    await api
      .post(`/api/kategoris/${id}`, formData)
      .then(() => {
        navigate("/admin/kategoris");
        Swal.fire("Berhasil!", "Data kategori berhasil diperbarui.", "success");
      })
      .catch((error) => {
        setErrors(error.response?.data || {});
      });
  };

  return (
    <AdminLayout
      title="Edit Kategori"
      description="Perbarui nama kategori berita."
      actions={
        <Link
          to="/admin/kategoris"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#60C1E5]/35 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm hover:bg-[#A0E0EF]/30 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali
        </Link>
      }
    >
      <div className="max-w-xl rounded-xl border border-[#60C1E5]/35 bg-white p-6 shadow-sm">
        <form onSubmit={updateKategori} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1B365D] block">
              Nama Kategori
            </label>
            <input
              type="text"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              placeholder="Masukkan nama kategori"
              className="flex h-10 w-full rounded-md border border-[#60C1E5]/35 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#005A9C] focus:ring-offset-1"
            />
            {errors.kategori && (
              <p className="text-xs font-medium text-red-600">{errors.kategori[0]}</p>
            )}
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-[#005A9C] px-4 py-2 text-sm font-medium text-white shadow hover:bg-[#1B365D] transition-colors"
            >
              Simpan Perubahan
            </button>
            <Link
              to="/admin/kategoris"
              className="inline-flex items-center justify-center rounded-md border border-[#60C1E5]/35 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-[#A0E0EF]/30 transition-colors"
            >
              Batal
            </Link>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default KategoriUpdate;
