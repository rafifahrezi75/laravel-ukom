import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, LogOut } from "lucide-react";
import Swal from "sweetalert2";
import api from "../api";
import NavbarAdmin from "./navbarAdmin";
import DemoBanner from "../components/DemoBanner";

const AdminLayout = ({ title, description, actions, children, onUserLoaded }) => {
  const [user, setUser] = useState({});
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const roles = localStorage.getItem("roles");

  useEffect(() => {
    if (roles) {
      navigate("/dashboard");
      return;
    }
    if (!token) {
      navigate("/login");
      return;
    }

    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    api
      .get("/api/user")
      .then((res) => {
        setUser(res.data);
        if (onUserLoaded) onUserLoaded(res.data);
      })
      .catch(() => {});
  }, [navigate, roles, token]);

  const logoutHandler = async () => {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    await api.post("/api/logout").catch(() => {});
    localStorage.removeItem("token");
    localStorage.removeItem("demo_mode");
    navigate("/login");
    Swal.fire("Logout Berhasil!", "Anda telah keluar dari panel admin.", "success");
  };

  return (
    <div className="min-h-screen flex bg-[#A0E0EF]/15 text-[#1B365D] antialiased">
      <NavbarAdmin mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-14 border-b border-[#60C1E5]/30 bg-white/95 backdrop-blur px-4 lg:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center rounded-md border border-[#60C1E5]/40 p-1.5 text-[#1B365D] hover:bg-[#A0E0EF]/20"
              aria-label="Buka menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <p className="text-xs font-medium text-[#1B365D]/60 truncate">
              Panel Redaksi <span className="mx-1.5">/</span>
              <span className="font-semibold text-[#1B365D]">{title}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#005A9C] text-xs font-medium text-white">
                {(user.name || "A").slice(0, 1).toUpperCase()}
              </span>
              <span className="text-sm font-medium text-[#1B365D]">
                {user.name || "Admin"}
              </span>
            </div>
            <button
              type="button"
              onClick={logoutHandler}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#60C1E5]/50 bg-white px-3 py-1.5 text-xs font-medium text-[#1B365D] shadow-sm hover:bg-[#A0E0EF]/25 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5 text-[#005A9C]" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <DemoBanner user={user} />
          {(description || actions) && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1B365D]">
                  {title}
                </h2>
                {description && (
                  <p className="text-sm text-[#1B365D]/70 mt-1">{description}</p>
                )}
              </div>
              {actions && <div className="flex items-center gap-2">{actions}</div>}
            </div>
          )}

          {typeof children === "function" ? children(user) : children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
