import * as React from "react";
import { LayoutGrid, ExternalLink } from "lucide-react";

export type EcosystemAppId =
  | "docs"
  | "admin"
  | "finance"
  | "trace"
  | "terra"
  | "treecare"
  | "sales";

interface EcosystemApp {
  id: EcosystemAppId;
  name: string;
  subtitle: string;
  href: string;
  requiredPermissions: string[];
  renderLogo: () => React.ReactNode;
}

export interface EcosystemSwitcherProps {
  currentAppId?: EcosystemAppId;
  permissions?: string[];
  coreIamUrl?: string;
}

function DocsLogoMark() {
  const uid = React.useId().replace(/:/g, "");
  const bgId = `docs-bg-${uid}`;
  const goldId = `docs-gold-${uid}`;
  return (
    <svg
      viewBox="0 0 48 48"
      width={36}
      height={36}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-9 h-9 rounded-xl shrink-0 drop-shadow-xs"
    >
      <defs>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${bgId})`} />
      <path
        d="M12 28L24 16L36 28M24 16V36"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeOpacity="0.25"
        strokeDasharray="2 2"
      />
      <path
        d="M15 32V19C15 17.5 18 16 24 18V31C18 29.5 15 30.5 15 32Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <path
        d="M33 32V19C33 17.5 30 16 24 18V31C30 29.5 33 30.5 33 32Z"
        fill="#E6FFFA"
        fillOpacity="0.85"
      />
      <path d="M24 18V31" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="24" cy="13" r="2.5" fill={`url(#${goldId})`} stroke="#FFFFFF" strokeWidth="1" />
    </svg>
  );
}

function TraceLogoMark() {
  return (
    <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200/70 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 54 54" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 42C10 24 22 10 40 8C40 26 28 40 10 42Z" fill="#00A896" />
        <path d="M24 42C24 28 32 18 44 16C44 30 36 40 24 42Z" fill="#00E5FF" opacity="0.9" />
      </svg>
    </div>
  );
}

function TreeCareLogoMark() {
  const uid = React.useId().replace(/:/g, "");
  const bgId = `tc-bg-${uid}`;
  const goldId = `tc-gold-${uid}`;
  const stemId = `tc-stem-${uid}`;
  return (
    <svg
      viewBox="0 0 48 48"
      className="w-9 h-9 rounded-xl shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={stemId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E6FFFA" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${bgId})`} />
      <path
        d="M12 28L24 16L36 28M24 16V36M16 24L24 32L32 24"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeOpacity="0.3"
        strokeDasharray="2 2"
      />
      <path
        d="M24 37V22M24 26L18 20M24 24L30 18M24 30L17 25M24 28L31 23"
        stroke={`url(#${stemId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 10C21.5 10 19.5 11.5 18.5 13.5C16.5 14 15 15.8 15 18C15 19.8 16 21.2 17.5 22M24 10C26.5 10 28.5 11.5 29.5 13.5C31.5 14 33 15.8 33 18C33 19.8 32 21.2 30.5 22"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <circle cx="24" cy="11" r="2.8" fill={`url(#${goldId})`} stroke="#FFFFFF" strokeWidth="1" />
      <circle cx="15" cy="19" r="1.8" fill="#FFFFFF" />
      <circle cx="33" cy="19" r="1.8" fill="#FFFFFF" />
      <circle cx="18" cy="27" r="1.6" fill="#A7F3D0" />
      <circle cx="30" cy="27" r="1.6" fill="#A7F3D0" />
    </svg>
  );
}

function HtfarmBrandMark({ tintClass }: { tintClass?: string }) {
  return (
    <div
      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 p-1 border ${
        tintClass ?? "bg-emerald-50/70 border-emerald-200/70"
      }`}
    >
      <img
        src="/ecosystem/htfarm-logo-mark.svg"
        alt="HT FARM"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

function getEnvMap(): Record<string, string | undefined> {
  return ((import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {});
}

function resolveCoreIamUrl(override?: string): string {
  if (override) return override.replace(/\/+$/, "");
  const configured = (getEnvMap().VITE_CORE_IAM_URL || "").trim();
  if (configured) return configured.replace(/\/+$/, "");
  if (typeof window !== "undefined") {
    const h = window.location.hostname;
    if (h === "localhost" || h === "127.0.0.1") return "http://localhost:3112/api/v1";
  }
  return "https://api.htfarm.vn/api/v1";
}

function resolveAppUrl(
  envKey: string,
  localDefault: string,
  prodDefault: string,
): { href: string; subtitle: string } {
  const configured = (getEnvMap()[envKey] || "").trim();
  const isLocal =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
  const href = configured || (isLocal ? localDefault : prodDefault);
  let subtitle = prodDefault.replace(/^https?:\/\//, "");
  try {
    subtitle = new URL(href).host;
  } catch {
    // keep fallback
  }
  return { href, subtitle };
}

function hasAnyPermission(userPerms: string[], requiredPerms: string[]): boolean {
  if (userPerms.includes("*")) return true;
  return userPerms.some((userPerm) =>
    requiredPerms.some((req) => {
      if (userPerm === req) return true;
      if (userPerm.endsWith(".*")) {
        return req.startsWith(userPerm.slice(0, -1));
      }
      if (req.endsWith(".*")) {
        return userPerm.startsWith(req.slice(0, -1));
      }
      return false;
    }),
  );
}

function buildEcosystemApps(): EcosystemApp[] {
  const docs = resolveAppUrl("VITE_ECOSYSTEM_DOCS_URL", "http://localhost:4180", "https://docs.htfarm.vn");
  const admin = resolveAppUrl("VITE_ECOSYSTEM_ADMIN_URL", "http://localhost:5173", "https://admin.htfarm.vn");
  const finance = resolveAppUrl("VITE_ECOSYSTEM_FINANCE_URL", "http://localhost:5177", "https://chitieu.htfarm.vn");
  const trace = resolveAppUrl("VITE_ECOSYSTEM_TRACE_URL", "http://localhost:5174/portal", "https://trace.htfarm.vn/portal");
  const terra = resolveAppUrl("VITE_ECOSYSTEM_TERRA_URL", "http://localhost:5178", "https://terra.htfarm.vn");
  const treecare = resolveAppUrl("VITE_ECOSYSTEM_TREECARE_URL", "http://localhost:5176", "https://treecare.htfarm.vn");
  const sales = resolveAppUrl("VITE_ECOSYSTEM_SALES_URL", "http://localhost:5179/admin/", "https://htfarm.vn/admin/");

  return [
    {
      id: "docs",
      name: "Tài liệu",
      subtitle: docs.subtitle,
      href: docs.href,
      requiredPermissions: [
        "documents.view",
        "documents.create",
        "documents.update",
        "documents.publish",
        "documents.delete",
      ],
      renderLogo: () => <DocsLogoMark />,
    },
    {
      id: "admin",
      name: "Quản trị",
      subtitle: admin.subtitle,
      href: admin.href,
      requiredPermissions: ["dashboard.view", "farm.*", "inventory.*", "finance.*", "hr.*", "admin.*"],
      renderLogo: () => <HtfarmBrandMark tintClass="bg-emerald-50 border-emerald-200/80" />,
    },
    {
      id: "finance",
      name: "Chi tiêu",
      subtitle: finance.subtitle,
      href: finance.href,
      requiredPermissions: [
        "chitieu.view",
        "chitieu.manage",
        "chitieu.payment.approve",
        "chitieu.transaction.delete",
        "chitieu.report.export",
        "chitieu.settings.manage",
      ],
      renderLogo: () => (
        <div className="w-9 h-9 rounded-xl bg-lime-50 border border-lime-200/80 flex items-center justify-center shrink-0 p-1">
          <img src="/ecosystem/quanlychitieu.svg" alt="Quản lý chi tiêu" className="w-full h-full object-contain" />
        </div>
      ),
    },
    {
      id: "trace",
      name: "Truy xuất",
      subtitle: trace.subtitle,
      href: trace.href,
      requiredPermissions: [
        "trace.view",
        "trace.batch.manage",
        "trace.stamp.issue",
        "trace.blockchain.anchor",
        "trace.audit.view",
        "trace.qr.approve",
      ],
      renderLogo: () => <TraceLogoMark />,
    },
    {
      id: "terra",
      name: "Terra",
      subtitle: terra.subtitle,
      href: terra.href,
      requiredPermissions: [
        "iot.view",
        "iot.control",
        "terra.sample.manage",
        "terra.sample.delete",
        "terra.device.config",
      ],
      renderLogo: () => (
        <div className="w-9 h-9 rounded-xl bg-cyan-50/80 border border-cyan-200/80 flex items-center justify-center shrink-0 p-1">
          <img src="/ecosystem/terra-logo.svg" alt="HT FARM Terra" className="w-full h-full object-contain" />
        </div>
      ),
    },
    {
      id: "treecare",
      name: "TreeCare",
      subtitle: treecare.subtitle,
      href: treecare.href,
      requiredPermissions: [
        "treecare.view",
        "treecare.assess",
        "treecare.plan.assign",
        "treecare.export",
        "treecare.admin",
      ],
      renderLogo: () => <TreeCareLogoMark />,
    },
    {
      id: "sales",
      name: "Bán hàng",
      subtitle: sales.subtitle,
      href: sales.href,
      requiredPermissions: ["commerce.*", "cod.preorder.*", "inventory.*"],
      renderLogo: () => <HtfarmBrandMark tintClass="bg-sky-50 border-sky-200/80" />,
    },
  ];
}

export function EcosystemSwitcher({
  currentAppId = "finance",
  permissions,
  coreIamUrl,
}: EcosystemSwitcherProps) {
  const [open, setOpen] = React.useState(false);
  const [corePermissions, setCorePermissions] = React.useState<string[] | null>(null);
  const [sessionState, setSessionState] = React.useState<"idle" | "loading" | "ready" | "error">("idle");
  const [retryNonce, setRetryNonce] = React.useState(0);
  const lastValidPermissionsRef = React.useRef<string[] | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    let active = true;
    const iamUrl = resolveCoreIamUrl(coreIamUrl);
    if (lastValidPermissionsRef.current === null) {
      setSessionState("loading");
    } else if (open) {
      setSessionState((prev) => (prev === "error" ? "loading" : prev));
    }
    fetch(`${iamUrl}/auth/sso/session`, { credentials: "include", cache: "no-store" })
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
          if (active) {
            lastValidPermissionsRef.current = [];
            setCorePermissions([]);
            setSessionState("ready");
          }
          return null;
        }
        if (!res.ok) {
          throw new Error(`HTTP_${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (!active || !data) return;
        const payload = data?.data ?? data;
        if (Array.isArray(payload?.permissions)) {
          lastValidPermissionsRef.current = payload.permissions;
          setCorePermissions(payload.permissions);
        }
        setSessionState("ready");
      })
      .catch(() => {
        if (active) {
          setSessionState("error");
        }
      });
    return () => {
      active = false;
    };
  }, [coreIamUrl, open, retryNonce]);

  React.useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const effectivePermissions = corePermissions ?? lastValidPermissionsRef.current ?? permissions ?? [];
  const isInitialLoading = sessionState === "loading" && corePermissions === null && !(permissions && permissions.length > 0);
  const allApps = React.useMemo(() => buildEcosystemApps(), []);
  const visibleApps = React.useMemo(
    () =>
      allApps.filter(
        (app) =>
          app.id === currentAppId ||
          hasAnyPermission(effectivePermissions, app.requiredPermissions),
      ),
    [allApps, currentAppId, effectivePermissions],
  );

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Hệ sinh thái HT FARM"
        title="Hệ sinh thái HT FARM"
        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30 ${
          open
            ? "border-emerald-300 bg-emerald-50 text-emerald-700 shadow-2xs"
            : "border-slate-200/90 bg-white text-slate-600 hover:bg-slate-50 hover:text-emerald-700 hover:border-emerald-200 shadow-2xs"
        }`}
      >
        <LayoutGrid className="w-4 h-4" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Danh sách ứng dụng HT FARM"
          className="fixed inset-x-3 top-16 sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2.5 sm:w-[min(95vw,760px)] max-h-[calc(100dvh-5rem)] flex flex-col rounded-2xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] z-50 overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 sm:px-7 pt-4 sm:pt-6 pb-3.5 sm:pb-4 border-b border-slate-100 shrink-0 bg-white">
            <div>
              <p className="text-[15px] font-bold text-slate-900 tracking-tight">
                Hệ sinh thái HT FARM
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Chuyển nhanh giữa các ứng dụng nội bộ
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 border border-emerald-200/70 px-3 py-1 text-[11px] font-bold text-emerald-700 shrink-0">
              {isInitialLoading ? "Đang tải..." : `${visibleApps.length} ứng dụng`}
            </span>
          </div>

          <div className="overflow-y-auto overscroll-contain p-3.5 sm:p-6">
            {sessionState === "error" && (
              <div
                role="alert"
                className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900"
              >
                <span>Không tải được đầy đủ danh sách ứng dụng từ hệ thống xác thực.</span>
                <button
                  type="button"
                  onClick={() => setRetryNonce((n) => n + 1)}
                  className="rounded-lg border border-amber-300 bg-white px-2.5 py-1 font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
                >
                  Thử lại
                </button>
              </div>
            )}
            {isInitialLoading && (
              <p className="mb-3 text-xs text-slate-500">
                Đang kiểm tra quyền truy cập ứng dụng...
              </p>
            )}
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-x-5 sm:gap-y-3">
              {visibleApps.map((app) =>
                app.id === currentAppId ? (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      triggerRef.current?.focus();
                    }}
                    className="group flex items-center gap-3 sm:gap-3.5 rounded-xl border border-emerald-500/80 bg-emerald-50/40 px-3 py-2.5 sm:px-3.5 sm:py-3 text-left transition-all cursor-pointer"
                  >
                    <div className="sm:scale-110 shrink-0">{app.renderLogo()}</div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] sm:text-sm font-semibold text-slate-900 leading-snug">
                        {app.name}
                      </div>
                      <div className="text-[11px] sm:text-xs font-medium text-emerald-600 leading-snug mt-0.5">
                        Đang mở
                      </div>
                    </div>
                  </button>
                ) : (
                  <a
                    key={app.id}
                    href={app.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 sm:gap-3.5 rounded-xl border border-transparent hover:border-slate-200/80 hover:bg-slate-50/80 px-3 py-2.5 sm:px-3.5 sm:py-3 text-left transition-all"
                  >
                    <div className="sm:scale-110 shrink-0">{app.renderLogo()}</div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[13px] sm:text-sm font-medium text-slate-800 group-hover:text-emerald-700 leading-snug">
                          {app.name}
                        </span>
                        <ExternalLink className="w-3 h-3 text-slate-300 opacity-0 group-hover:opacity-100 shrink-0 transition-opacity" />
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-400 leading-snug mt-0.5 truncate">
                        {app.subtitle}
                      </div>
                    </div>
                  </a>
                ),
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
