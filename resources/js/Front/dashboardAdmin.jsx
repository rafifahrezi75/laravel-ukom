import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  FolderKanban,
  MessageSquare,
  Users,
  Plus,
} from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title as ChartTitle,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";
import api from "../api";
import AdminLayout from "./AdminLayout";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  ChartTitle,
  Tooltip,
  Legend
);

const DashboardAdmin = () => {
  const [artikels, setArtikels] = useState([]);
  const [komentars, setKomentars] = useState([]);
  const [kategoris, setKategoris] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const toList = (res) =>
      Array.isArray(res?.data?.data)
        ? res.data.data
        : res?.data?.data?.data || [];

    Promise.all([
      api.get("/api/indexartikel").then((res) => setArtikels(toList(res))).catch(() => {}),
      api.get("/api/indexkomentar").then((res) => setKomentars(toList(res))).catch(() => {}),
      api.get("/api/indexkategori").then((res) => setKategoris(toList(res))).catch(() => {}),
      api.get("/api/indexuser").then((res) => setUsers(toList(res))).catch(() => {}),
    ]);
  }, []);

  const dataBar = {
    labels: ["Utama", "Rekomendasi", "Terbaru"],
    datasets: [
      {
        label: "Jumlah Artikel",
        data: [
          artikels.filter((a) => Number(a.status) === 1).length,
          artikels.filter((a) => Number(a.status) === 2).length,
          artikels.filter((a) => Number(a.status) === 3).length,
        ],
        backgroundColor: ["#1B365D", "#005A9C", "#60C1E5"],
        borderRadius: 6,
      },
    ],
  };

  const dataPie = {
    labels: ["Pending / Ditolak", "Menunggu", "Disetujui"],
    datasets: [
      {
        data: [
          komentars.filter((k) => Number(k.statuskomen) === 0).length,
          komentars.filter((k) => Number(k.statuskomen) === 2).length,
          komentars.filter((k) => Number(k.statuskomen) === 1 || Number(k.statuskomen) === 3).length,
        ],
        backgroundColor: ["#1B365D", "#60C1E5", "#005A9C"],
      },
    ],
  };

  const stats = [
    { label: "Total Artikel", value: artikels.length, icon: FileText, to: "/admin/artikel" },
    { label: "Total Kategori", value: kategoris.length, icon: FolderKanban, to: "/admin/kategoris" },
    { label: "Total Komentar", value: komentars.length, icon: MessageSquare, to: "/admin/komentar" },
    { label: "Total Pengguna", value: users.length, icon: Users, to: "/admin/akun" },
  ];

  return (
    <AdminLayout
      title="Dashboard"
      description="Ringkasan statistik portal berita, kategori, komentar, dan pengguna."
      actions={
        <Link
          to="/admin/artikel/create"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#005A9C] px-3.5 py-2 text-xs font-medium text-white shadow hover:bg-[#1B365D] transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Tambah Artikel
        </Link>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              className="group rounded-xl border border-[#60C1E5]/35 bg-white p-5 shadow-sm hover:border-[#005A9C] transition-colors"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-[#1B365D]/70">{item.label}</p>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#A0E0EF]/35 text-[#005A9C] group-hover:bg-[#005A9C] group-hover:text-white transition-colors">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2.5 text-2xl font-bold tracking-tight text-[#1B365D]">
                {item.value}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-7">
        <div className="lg:col-span-4 rounded-xl border border-[#60C1E5]/35 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[#1B365D]">Distribusi Status Artikel</h3>
            <p className="text-xs text-[#1B365D]/65">Pengelompokan artikel berdasarkan kurasi berita</p>
          </div>
          <Bar data={dataBar} />
        </div>
        <div className="lg:col-span-3 rounded-xl border border-[#60C1E5]/35 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[#1B365D]">Moderasi Komentar</h3>
            <p className="text-xs text-[#1B365D]/65">Status persetujuan komentar pembaca</p>
          </div>
          <Pie data={dataPie} />
        </div>
      </div>
    </AdminLayout>
  );
};

export default DashboardAdmin;
