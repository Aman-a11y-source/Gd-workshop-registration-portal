"use client";

import * as React from "react";
import {
  AlertCircle,
  Download,
  Eye,
  EyeOff,
  Laptop,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { EXPERIENCE_LEVELS, SITE, STUDY_YEARS } from "@/lib/constants";
import type { AdminStatsDTO, RegistrationDTO } from "@/lib/types";
import { formatPhoneDisplay } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  superuserConfigured: boolean;
  dbConfigured: boolean;
}

const EMPTY_STATS: AdminStatsDTO = {
  total: 0,
  withLaptop: 0,
  beginners: 0,
  intermediate: 0,
  advanced: 0,
  topDepartment: "—",
};

export function AdminDashboard({
  initialAuthenticated,
  superuserConfigured,
  dbConfigured,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = React.useState(initialAuthenticated);

  // Login state
  const [identifier, setIdentifier] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loginError, setLoginError] = React.useState<string | null>(null);
  const [loggingIn, setLoggingIn] = React.useState(false);

  // Data state
  const [rows, setRows] = React.useState<RegistrationDTO[]>([]);
  const [stats, setStats] = React.useState<AdminStatsDTO>(EMPTY_STATS);
  const [loading, setLoading] = React.useState(false);
  const [fetchError, setFetchError] = React.useState<string | null>(null);

  // Filters
  const [searchInput, setSearchInput] = React.useState("");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [yearFilter, setYearFilter] = React.useState("all");
  const [expFilter, setExpFilter] = React.useState("all");
  const [laptopFilter, setLaptopFilter] = React.useState("all");

  // Delete confirmation modal
  const [pendingDelete, setPendingDelete] = React.useState<RegistrationDTO | null>(
    null
  );
  const [deleting, setDeleting] = React.useState(false);

  // Debounce search input
  React.useEffect(() => {
    const t = setTimeout(() => setSearchQuery(searchInput.trim()), 280);
    return () => clearTimeout(t);
  }, [searchInput]);

  const buildQueryParams = React.useCallback(() => {
    const sp = new URLSearchParams();
    if (searchQuery) sp.set("q", searchQuery);
    if (yearFilter !== "all") sp.set("year", yearFilter);
    if (expFilter !== "all") sp.set("experience", expFilter);
    if (laptopFilter !== "all") sp.set("laptop", laptopFilter);
    return sp.toString();
  }, [searchQuery, yearFilter, expFilter, laptopFilter]);

  const loadRegistrations = React.useCallback(async () => {
    if (!authenticated || !dbConfigured) return;
    setLoading(true);
    setFetchError(null);
    try {
      const qs = buildQueryParams();
      const res = await fetch(`/api/admin/registrations${qs ? `?${qs}` : ""}`, {
        cache: "no-store",
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setFetchError(data.error ?? "Failed to load registrations.");
        return;
      }
      setRows(data.registrations ?? []);
      setStats(data.stats ?? EMPTY_STATS);
    } catch {
      setFetchError("Network error while fetching registrations.");
    } finally {
      setLoading(false);
    }
  }, [authenticated, dbConfigured, buildQueryParams]);

  React.useEffect(() => {
    loadRegistrations();
  }, [loadRegistrations]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error ?? "Sign in failed.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
      toast.success("Signed in as superuser");
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setRows([]);
    setStats(EMPTY_STATS);
  }

  async function handleConfirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/registrations/${pendingDelete.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Could not delete entry.");
        return;
      }
      toast.success(`Removed ${pendingDelete.fullName}`);
      setPendingDelete(null);
      await loadRegistrations();
    } catch {
      toast.error("Network error while deleting.");
    } finally {
      setDeleting(false);
    }
  }

  function handleExportCsv() {
    const qs = buildQueryParams();
    window.location.href = `/api/admin/export${qs ? `?${qs}` : ""}`;
  }

  function clearFilters() {
    setSearchInput("");
    setSearchQuery("");
    setYearFilter("all");
    setExpFilter("all");
    setLaptopFilter("all");
  }

  const hasActiveFilters =
    Boolean(searchQuery) ||
    yearFilter !== "all" ||
    expFilter !== "all" ||
    laptopFilter !== "all";

  if (!authenticated) {
    return (
      <div className="mx-auto w-full max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-white/12 bg-[#0c0b14] p-6 sm:p-8 shadow-2xl shadow-black/50">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#7c3aed]/40 bg-[#7c3aed]/15 text-[#a78bfa]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-xl font-bold text-[#f4f4f7]">
                Superuser Login
              </h1>
              <p className="text-xs text-[#99a1af]">
                {SITE.clubShort} · {SITE.workshopShort}
              </p>
            </div>
          </div>

          {!superuserConfigured ? (
            <div
              role="status"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#f59e0b]/35 bg-[#f59e0b]/8 p-3.5 text-xs leading-relaxed text-[#fde68a]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" aria-hidden="true" />
              <span>
                Add <code className="font-mono">SUPERUSER_PHONE</code>,{" "}
                <code className="font-mono">SUPERUSER_PASSWORD</code>, and{" "}
                <code className="font-mono">SESSION_SECRET</code> to your
                environment variables to enable admin login.
              </span>
            </div>
          ) : null}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-id">Phone number or admin ID</Label>
              <Input
                id="admin-id"
                autoComplete="username"
                placeholder="+91 98765 43210"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-password">Password</Label>
              <div className="relative">
                <Input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#99a1af] hover:bg-white/6 hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {loginError ? (
              <p role="alert" className="flex items-center gap-1.5 text-sm text-[#fca5a5]">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                {loginError}
              </p>
            ) : null}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loggingIn || !superuserConfigured}
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                  Signing in…
                </>
              ) : (
                "Sign in to dashboard"
              )}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ffdf]">
            Superuser Console
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-[#f4f4f7] sm:text-3xl">
            Registrations
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={loadRegistrations}
            disabled={loading}
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            Refresh
          </Button>
          <Button
            variant="cyan"
            size="sm"
            onClick={handleExportCsv}
            disabled={rows.length === 0}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Export CSV
          </Button>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </Button>
        </div>
      </div>

      {/* Compact KPI strip */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Total Registered", value: stats.total, accent: "#00ffdf" },
          { label: "Bringing Laptop", value: stats.withLaptop, accent: "#a78bfa" },
          { label: "Beginners", value: stats.beginners, accent: "#38bdf8" },
          {
            label: "Top Department",
            value: stats.topDepartment.replace(/\s*\([^)]*\)$/, "").slice(0, 22),
            accent: "#34d399",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-white/10 bg-[#0c0b14] p-4"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#99a1af]">
              {kpi.label}
            </p>
            <p
              className="mt-1.5 truncate text-xl font-bold tabular-nums sm:text-2xl"
              style={{ color: kpi.accent }}
            >
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6a7282]"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search registrations"
            placeholder="Search name, phone, dept, roll or ID…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-10 min-h-11 text-sm"
          />
        </div>

        <div className="md:col-span-2">
          <Select value={yearFilter} onValueChange={setYearFilter}>
            <SelectTrigger aria-label="Filter by year" className="min-h-11 text-sm">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All years</SelectItem>
              {STUDY_YEARS.map((y) => (
                <SelectItem key={y} value={y}>
                  {y} year
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-3">
          <Select value={expFilter} onValueChange={setExpFilter}>
            <SelectTrigger aria-label="Filter by experience" className="min-h-11 text-sm">
              <SelectValue placeholder="Experience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All experience</SelectItem>
              {EXPERIENCE_LEVELS.map((l) => (
                <SelectItem key={l} value={l}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-2">
          <Select value={laptopFilter} onValueChange={setLaptopFilter}>
            <SelectTrigger aria-label="Filter by laptop" className="min-h-11 text-sm">
              <SelectValue placeholder="Laptop" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All laptop</SelectItem>
              <SelectItem value="yes">With laptop</SelectItem>
              <SelectItem value="no">No laptop</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {hasActiveFilters ? (
        <div className="mt-3 flex items-center justify-between text-xs text-[#99a1af]">
          <span>Showing {rows.length} matching result(s)</span>
          <button
            type="button"
            onClick={clearFilters}
            className="cursor-pointer text-[#00ffdf] hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : null}

      {!dbConfigured ? (
        <div className="mt-6 rounded-xl border border-[#f59e0b]/35 bg-[#f59e0b]/8 p-5 text-sm text-[#fde68a]">
          <code className="font-mono">MONGODB_URI</code> is not configured yet.
        </div>
      ) : fetchError ? (
        <div
          role="alert"
          className="mt-6 flex items-center gap-2 rounded-xl border border-[#ef4444]/35 bg-[#ef4444]/10 p-4 text-sm text-[#fca5a5]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {fetchError}
        </div>
      ) : loading && rows.length === 0 ? (
        <div className="mt-6 space-y-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-16 animate-pulse rounded-xl border border-white/8 bg-[#0c0b14]"
            />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/12 bg-[#0c0b14]/60 px-6 py-16 text-center">
          <Users className="h-9 w-9 text-[#6a7282]" aria-hidden="true" />
          <p className="mt-3 text-base font-semibold text-[#f4f4f7]">
            No registrations found
          </p>
          <p className="mt-1 text-sm text-[#99a1af]">
            {hasActiveFilters
              ? "Try clearing your search or filters."
              : "New workshop registrations will appear here automatically."}
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-white/10 bg-[#0c0b14] md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#0e0d19] font-mono text-[11px] uppercase tracking-[0.12em] text-[#99a1af]">
                <tr>
                  <th className="px-4 py-3.5">Pass ID</th>
                  <th className="px-4 py-3.5">Participant</th>
                  <th className="px-4 py-3.5">Mobile</th>
                  <th className="px-4 py-3.5">Department</th>
                  <th className="px-4 py-3.5">Year</th>
                  <th className="px-4 py-3.5">Experience</th>
                  <th className="px-4 py-3.5">Laptop</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {rows.map((r) => (
                  <tr
                    key={r.id}
                    className="transition-colors hover:bg-white/[0.025]"
                  >
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#00ffdf] whitespace-nowrap">
                      {r.regCode}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#f4f4f7]">{r.fullName}</p>
                      {r.rollNumber ? (
                        <p className="font-mono text-xs text-[#99a1af]">
                          {r.rollNumber}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#c7c9d4] whitespace-nowrap">
                      {formatPhoneDisplay(r.phone)}
                    </td>
                    <td className="px-4 py-3.5 text-[#c7c9d4] max-w-[220px] truncate">
                      {r.department}
                    </td>
                    <td className="px-4 py-3.5 text-[#c7c9d4] whitespace-nowrap">
                      {r.year}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-md border border-white/10 bg-white/4 px-2 py-0.5 text-xs text-[#e5e7eb]">
                        {r.experience}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      {r.bringLaptop ? (
                        <span className="inline-flex items-center gap-1 rounded-md border border-[#10b981]/35 bg-[#10b981]/10 px-2 py-0.5 text-xs text-[#34d399]">
                          <Laptop className="h-3 w-3" aria-hidden="true" />
                          Yes
                        </span>
                      ) : (
                        <span className="text-xs text-[#6a7282]">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setPendingDelete(r)}
                        aria-label={`Delete ${r.fullName}`}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#99a1af] transition-colors hover:bg-[#ef4444]/15 hover:text-[#fca5a5]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="mt-5 space-y-3 md:hidden">
            {rows.map((r) => (
              <article
                key={r.id}
                className="rounded-xl border border-white/10 bg-[#0c0b14] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-[#00ffdf]">
                      {r.regCode}
                    </p>
                    <h2 className="mt-0.5 truncate text-base font-bold text-[#f4f4f7]">
                      {r.fullName}
                    </h2>
                    <p className="font-mono text-xs text-[#c7c9d4]">
                      {formatPhoneDisplay(r.phone)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(r)}
                    aria-label={`Delete ${r.fullName}`}
                    className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-[#99a1af] hover:border-[#ef4444]/40 hover:bg-[#ef4444]/15 hover:text-[#fca5a5]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#c7c9d4]">
                  <span className="rounded-md border border-white/10 bg-white/4 px-2 py-1">
                    {r.department}
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/4 px-2 py-1">
                    {r.year} yr
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/4 px-2 py-1">
                    {r.experience}
                  </span>
                  {r.rollNumber ? (
                    <span className="rounded-md border border-white/10 bg-white/4 px-2 py-1 font-mono">
                      {r.rollNumber}
                    </span>
                  ) : null}
                  {r.bringLaptop ? (
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#10b981]/35 bg-[#10b981]/10 px-2 py-1 text-[#34d399]">
                      <Laptop className="h-3 w-3" aria-hidden="true" />
                      Laptop
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {/* Delete confirmation dialog */}
      <Dialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete registration?</DialogTitle>
            <DialogDescription>
              This will permanently remove{" "}
              <span className="font-semibold text-[#f4f4f7]">
                {pendingDelete?.fullName}
              </span>{" "}
              (<span className="font-mono text-[#00ffdf]">{pendingDelete?.regCode}</span>)
              from MongoDB Atlas. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6 flex justify-end gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPendingDelete(null)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleConfirmDelete}
              disabled={deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Deleting…
                </>
              ) : (
                "Delete entry"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
