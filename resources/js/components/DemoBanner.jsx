import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RefreshCw, LogOut, ShieldCheck, ChevronUp, X } from "lucide-react";
import api from "../api";

const ROLE_OPTIONS = [
  { key: "admin", label: "Admin", email: "admin@inkel.id" },
  { key: "user", label: "Pembaca", email: "budi.santoso@gmail.com" },
];

const DemoBanner = ({ user, variant = "banner" }) => {
  const navigate = useNavigate();
  const [busyAction, setBusyAction] = useState("");
  const [feedback, setFeedback] = useState("");
  const [expanded, setExpanded] = useState(false);

  const isDemo =
    import.meta.env.VITE_DEMO_MODE === "true" &&
    localStorage.getItem("demo_mode") === "true";

  if (!isDemo) return null;

  const handleSwitch = async (roleKey) => {
    if (busyAction) return;
    setBusyAction(roleKey);
    setFeedback("");
    try {
      const res = await api.post("/api/demo/switch", { role: roleKey });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("demo_mode", "true");
      if (roleKey === "user") {
        localStorage.setItem("roles", "user");
        navigate("/dashboard", { replace: true });
      } else {
        localStorage.removeItem("roles");
        navigate("/admin/dashboard", { replace: true });
      }
    } catch {
      setFeedback("Gagal beralih peran demo.");
    } finally {
      setBusyAction("");
    }
  };

  const handleReset = async () => {
    if (busyAction) return;
    setBusyAction("reset");
    setFeedback("");
    try {
      await api.post("/api/demo/reset");
      setFeedback("Data demo berhasil di-reset ke kondisi awal.");
      setTimeout(() => window.location.reload(), 400);
    } catch {
      setFeedback("Gagal mereset data demo. Coba lagi sebentar.");
    } finally {
      setBusyAction("");
    }
  };

  const handleExit = async () => {
    if (busyAction) return;
    setBusyAction("exit");
    try {
      await api.post("/api/demo/exit").catch(() => {});
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("roles");
      localStorage.removeItem("demo_mode");
      setBusyAction("");
      navigate("/", { replace: true });
    }
  };

  if (variant === "floating") {
    return (
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        {expanded && (
          <div className="w-72 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-lg space-y-3 text-slate-800 dark:text-slate-100">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#005A9C] dark:text-[#60C1E5]" />
                <span className="text-xs font-bold text-[#1B365D] dark:text-white">
                  Mode Demo Aktif
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                aria-label="Tutup panel demo"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              Anda masuk melalui portal demo (pengelolaan akun &amp; hak akses dikunci; data otomatis di-reset tiap 1 jam).
            </p>

            {feedback && (
              <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                {feedback}
              </p>
            )}

            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {ROLE_OPTIONS.map((opt) => {
                const isCurrent = user?.email === opt.email;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={Boolean(busyAction) || isCurrent}
                    onClick={() => handleSwitch(opt.key)}
                    className={`px-2.5 py-1.5 rounded text-xs font-semibold transition cursor-pointer disabled:cursor-default ${
                      isCurrent
                        ? "bg-[#1B365D] text-white"
                        : "border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {busyAction === opt.key ? "Memuat..." : opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                disabled={Boolean(busyAction)}
                onClick={handleReset}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#005A9C] dark:text-[#60C1E5] hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3 w-3 ${busyAction === "reset" ? "animate-spin" : ""}`}
                />
                <span>{busyAction === "reset" ? "Reset..." : "Reset"}</span>
              </button>
              <button
                type="button"
                disabled={Boolean(busyAction)}
                onClick={handleExit}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60"
              >
                <LogOut className="h-3 w-3" />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-md border border-[#005A9C]/30 bg-[#1B365D] px-3.5 py-2 text-xs font-semibold text-white shadow-md hover:bg-[#005A9C] transition-colors"
        >
          <span className="h-2 w-2 rounded-full bg-[#60C1E5]" />
          <span>Mode Demo</span>
          <ChevronUp
            className={`h-3.5 w-3.5 text-[#A0E0EF] transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#60C1E5]/50 bg-[#A0E0EF]/25 px-4 py-3 text-[#1B365D] shadow-sm">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-[#005A9C] mt-0.5 shrink-0" />
          <div>
            <span className="font-bold text-[#1B365D]">Mode Demo Aktif</span>
            <span className="text-[#1B365D]/80">
              {" "}
              - Anda masuk melalui portal demo (pengelolaan akun &amp; hak akses dikunci; data otomatis di-reset tiap 1 jam).
            </span>
            {feedback && (
              <p className="mt-1 font-semibold text-[#005A9C]">{feedback}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 rounded-lg bg-white/90 border border-[#60C1E5]/40 p-1">
            {ROLE_OPTIONS.map((opt) => {
              const isCurrent = user?.email === opt.email;
              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={Boolean(busyAction) || isCurrent}
                  onClick={() => handleSwitch(opt.key)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer disabled:cursor-default ${
                    isCurrent
                      ? "bg-[#1B365D] text-white shadow-sm"
                      : "text-[#1B365D]/70 hover:bg-[#A0E0EF]/35 hover:text-[#1B365D]"
                  }`}
                >
                  {busyAction === opt.key ? "Memuat..." : opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={Boolean(busyAction)}
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#60C1E5]/60 bg-white text-[#005A9C] hover:bg-[#A0E0EF]/30 text-xs font-semibold transition cursor-pointer disabled:opacity-60"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${busyAction === "reset" ? "animate-spin" : ""}`}
            />
            <span>{busyAction === "reset" ? "Mereset..." : "Reset Data"}</span>
          </button>

          <button
            type="button"
            disabled={Boolean(busyAction)}
            onClick={handleExit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1B365D]/20 bg-white text-[#1B365D] hover:bg-[#1B365D]/5 text-xs font-semibold transition cursor-pointer disabled:opacity-60"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Demo</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemoBanner;
