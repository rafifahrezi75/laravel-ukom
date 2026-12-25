import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Swal from "sweetalert2";
import api from "../../api";
import AdminLayout from "../AdminLayout";

const KomentarAprove = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState("");
  const [tglkomen, setTglKomen] = useState("");
  const [statuskomen, setStatusKomen] = useState("1");
  const [komentar, setKomentar] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    api.get(`/api/komentars/${id}`).then((res) => {
      const d = res.data.data;
      setName(d.name || "");
      setTglKomen(d.tglkomen || "");
      setStatusKomen(String(d.statuskomen ?? "1"));
      setKomentar(d.komentar || "");
    });
  }, [id]);

  const aproveKomentar = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("statuskomen", statuskomen);
    formData.append("_method", "PUT");

    await api
      .post(`/api/komentars/${id}`, formData)
      .then(() => {
        navigate("/admin/komentar");
        Swal.fire("Berhasil!", "Status komentar berhasil diperbarui.", "success");
      })
      .catch((error) => {
        setErrors(error.response?.data || {});
      });
  };

  return (
    <AdminLayout
      title="Moderasi Komentar"
      description="Tinjau dan ubah status persetujuan komentar pembaca."
      actions={
        <Link
          to="/admin/komentar"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#60C1E5]/35 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm hover:bg-[#A0E0EF]/30 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali
        </Link>
      }
    >
      <div className="max-w-xl rounded-xl border border-[#60C1E5]/35 bg-white p-6 shadow-sm space-y-5">
        <div className="rounded-lg border border-[#60C1E5]/35 bg-[#A0E0EF]/20 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="font-semibold text-[#1B365D]">{name || "Pembaca"}</span>
            <span>{tglkomen}</span>
          </div>
          <p className="text-sm text-zinc-700">{komentar}</p>
        </div>

        <form onSubmit={aproveKomentar} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#1B365D] block">
              Status Komentar
            </label>
            <select
              value={statuskomen}
              onChange={(e) => setStatusKomen(e.target.value)}
              className="flex h-10 w-full rounded-md border border-[#60C1E5]/35 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A9C]"
            >
              <option value="1">Ditolak / Disetujui (1)</option>
              <option value="2">Menunggu (2)</option>
              <option value="3">Disetujui (3)</option>
            </select>
            {errors.statuskomen && (
              <p className="text-xs text-red-600">{errors.statuskomen[0]}</p>
            )}
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-[#005A9C] px-4 py-2 text-sm font-medium text-white shadow hover:bg-[#1B365D] transition-colors"
            >
              Simpan Status
            </button>
            <Link
              to="/admin/komentar"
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

export default KomentarAprove;
