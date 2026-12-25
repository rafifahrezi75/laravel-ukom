import { Mail, ShieldCheck } from "lucide-react";
import AdminLayout from "../AdminLayout";

const ProfileAdmin = () => {
  const isDemo = localStorage.getItem("demo_mode") === "true";

  return (
    <AdminLayout
      title="Profil Admin"
      description="Informasi akun administrator yang sedang masuk."
    >
      {(user) => (
        <div className="max-w-2xl rounded-xl border border-[#60C1E5]/35 bg-white p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#005A9C] text-3xl font-bold text-white">
              {(user.name || "A").slice(0, 1).toUpperCase()}
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold tracking-tight text-[#1B365D]">
                  {user.name || "Admin Inkel"}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#A0E0EF]/30 px-2 py-0.5 text-xs font-medium text-zinc-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {user.role || "admin"}
                </span>
                {isDemo && (
                  <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                    Mode Demo
                  </span>
                )}
              </div>
              <p className="inline-flex items-center gap-1.5 text-sm text-zinc-500">
                <Mail className="h-4 w-4" />
                {user.email || "admin@inkel.id"}
              </p>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default ProfileAdmin;
