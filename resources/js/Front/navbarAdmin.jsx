import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Newspaper,
  Star,
  Flame,
  Clock,
  MessageSquare,
  Users,
  UserCircle,
  X,
} from "lucide-react";
import Logo from "../assets/logo.png";

const navGroups = [
  {
    label: "Utama",
    items: [
      { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/admin/kategoris", label: "Kategori", icon: FolderKanban },
      { to: "/admin/artikel", label: "Semua Artikel", icon: Newspaper },
    ],
  },
  {
    label: "Kurasi Berita",
    items: [
      { to: "/admin/utamaartikel", label: "Artikel Utama", icon: Star },
      { to: "/admin/rekomartikel", label: "Rekomendasi", icon: Flame },
      { to: "/admin/terbaruartikel", label: "Terbaru", icon: Clock },
    ],
  },
  {
    label: "Manajemen",
    items: [
      { to: "/admin/komentar", label: "Komentar", icon: MessageSquare },
      { to: "/admin/akun", label: "Pengguna", icon: Users },
      { to: "/admin/profil", label: "Profil Admin", icon: UserCircle },
    ],
  },
];

const NavbarAdmin = ({ mobileOpen = false, onClose }) => {
  const location = useLocation();

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#1B365D] text-white border-r border-[#005A9C]/40">
      <div className="h-14 px-4 border-b border-white/10 flex items-center justify-between">
        <Link
          to="/admin/dashboard"
          onClick={onClose}
          className="flex items-center gap-2.5 font-semibold text-white"
        >
          <img src={Logo} alt="Inkel" className="w-6 h-6 rounded" />
          <span className="text-sm tracking-tight">Inkel Admin</span>
        </Link>
        <div className="flex items-center gap-2">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden rounded-md p-1 text-[#A0E0EF] hover:bg-white/10 hover:text-white"
              aria-label="Tutup menu"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-5">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#60C1E5]/80">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.to === "/admin/dashboard"
                    ? location.pathname === "/admin/dashboard"
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#005A9C] text-white shadow-sm ring-1 ring-inset ring-[#60C1E5]/30"
                        : "text-[#A0E0EF]/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#A0E0EF]" : "text-[#60C1E5]"}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 min-h-screen sticky top-0 h-screen">
        {sidebarContent}
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#1B365D]/50 backdrop-blur-[1px]"
            onClick={onClose}
          />
          <aside className="relative w-64 max-w-[80vw] h-full shadow-xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default NavbarAdmin;
