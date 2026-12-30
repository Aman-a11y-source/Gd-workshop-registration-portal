"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Check,
  Copy,
  Eye,
  EyeOff,
  Laptop,
  Loader2,
  Lock,
  LogOut,
  PencilLine,
  Printer,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import {
  DEPARTMENTS,
  EXPERIENCE_LEVELS,
  SITE,
  STUDY_YEARS,
  type ExperienceLevel,
  type StudyYear,
} from "@/lib/constants";
import type { RegistrationDTO } from "@/lib/types";
import { formatPhoneDisplay, normalizePhone } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CornerCropMarks } from "@/components/workshop-svgs";
import { MntcLogo } from "@/components/mntc-logo";

type ViewMode = "register" | "login" | "edit" | "pass";

interface RegisterPortalProps {
  initialRegistration: RegistrationDTO | null;
  dbConfigured: boolean;
}

const easeOut = [0.22, 1, 0.36, 1] as const;

export function RegisterPortal({
  initialRegistration,
  dbConfigured,
}: RegisterPortalProps) {
  const [view, setView] = React.useState<ViewMode>(
    initialRegistration ? "pass" : "register"
  );
  const [registration, setRegistration] = React.useState<RegistrationDTO | null>(
    initialRegistration
  );

  // Auth inputs (used for Register & Sign in)
  const [phoneInput, setPhoneInput] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  // Profile fields (no Email, no College)
  const [fullName, setFullName] = React.useState(initialRegistration?.fullName ?? "");
  const [selectedDept, setSelectedDept] = React.useState(() => {
    const existing = initialRegistration?.department ?? "";
    if (!existing) return "";
    return (DEPARTMENTS as readonly string[]).includes(existing) ? existing : "Other";
  });
  const [customDept, setCustomDept] = React.useState(() => {
    const existing = initialRegistration?.department ?? "";
    if (!existing) return "";
    return (DEPARTMENTS as readonly string[]).includes(existing) ? "" : existing;
  });
  const [year, setYear] = React.useState<StudyYear>(initialRegistration?.year ?? "1st");
  const [rollNumber, setRollNumber] = React.useState(initialRegistration?.rollNumber ?? "");
  const [experience, setExperience] = React.useState<ExperienceLevel>(
    initialRegistration?.experience ?? "Beginner"
  );
  const [bringLaptop, setBringLaptop] = React.useState(
    initialRegistration?.bringLaptop ?? false
  );
  const [consentContact, setConsentContact] = React.useState(
    initialRegistration?.consentContact ?? false
  );

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [copiedCode, setCopiedCode] = React.useState(false);

  function populateFormFromReg(reg: RegistrationDTO) {
    setFullName(reg.fullName);
    if ((DEPARTMENTS as readonly string[]).includes(reg.department)) {
      setSelectedDept(reg.department);
      setCustomDept("");
    } else {
      setSelectedDept("Other");
      setCustomDept(reg.department);
    }
    setYear(reg.year);
    setRollNumber(reg.rollNumber ?? "");
    setExperience(reg.experience);
    setBringLaptop(reg.bringLaptop);
    setConsentContact(true);
    setFieldErrors({});
    setFormError(null);
  }

  function clearFieldError(name: string) {
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const normalized = normalizePhone(phoneInput);
    if (!normalized) {
      setFieldErrors({ phone: "Enter a valid 10-digit Indian mobile number." });
      return;
    }
    if (!password) {
      setFieldErrors({ password: "Enter your password." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalized, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error ?? "Invalid mobile number or password.");
        return;
      }

      setRegistration(data.registration);
      populateFormFromReg(data.registration);
      setPassword("");
      toast.success("Welcome back! Here is your workshop pass.");
      setView("pass");
    } catch {
      setFormError("Network error while signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);

    const errors: Record<string, string> = {};
    const normalized = normalizePhone(phoneInput);
    if (!normalized) {
      errors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }
    if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }
    const department =
      selectedDept === "Other" ? customDept.trim() : selectedDept.trim();
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    } else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(fullName.trim())) {
      errors.fullName = "Please use letters and spaces only.";
    }
    if (department.length < 2) {
      errors.department = "Please select or enter your department.";
    }
    if (!consentContact) {
      errors.consentContact =
        "Please confirm your details are correct so we can contact you.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: normalized,
          password,
          fullName: fullName.trim(),
          department,
          year,
          rollNumber: rollNumber.trim(),
          experience,
          bringLaptop,
          consentContact: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data.error ?? "Could not complete registration.");
        return;
      }

      setRegistration(data.registration);
      setPassword("");
      setConfirmPassword("");
      toast.success("You're registered for the GD & UI/UX Workshop!");
      setView("pass");
    } catch {
      setFormError("Network error while registering. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);

    const errors: Record<string, string> = {};
    const department =
      selectedDept === "Other" ? customDept.trim() : selectedDept.trim();
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    } else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(fullName.trim())) {
      errors.fullName = "Please use letters and spaces only.";
    }
    if (department.length < 2) {
      errors.department = "Please select or enter your department.";
    }
    if (!consentContact) {
      errors.consentContact =
        "Please confirm your details are correct so we can contact you.";
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    setSubmitting(true);
    try {
      const res = await fetch("/api/registrations/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          department,
          year,
          rollNumber: rollNumber.trim(),
          experience,
          bringLaptop,
          consentContact: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data.error ?? "Could not update registration.");
        return;
      }

      setRegistration(data.registration);
      toast.success("Registration updated!");
      setView("pass");
    } catch {
      setFormError("Network error while saving changes. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    setRegistration(null);
    setPhoneInput("");
    setPassword("");
    setConfirmPassword("");
    setFullName("");
    setSelectedDept("");
    setCustomDept("");
    setYear("1st");
    setRollNumber("");
    setExperience("Beginner");
    setBringLaptop(false);
    setConsentContact(false);
    setFieldErrors({});
    setFormError(null);
    setView("register");
  }

  async function handleCopyCode() {
    if (!registration) return;
    try {
      await navigator.clipboard.writeText(registration.regCode);
      setCopiedCode(true);
      toast.success("Registration ID copied");
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      toast.error("Could not copy ID");
    }
  }

  const showTabs = view === "register" || view === "login";

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="no-print text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#00ffdf]">
          {SITE.clubShort} · {SITE.institute}
        </p>
        <h1 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[#f4f4f7] sm:text-4xl">
          {view === "login"
            ? "Sign in"
            : view === "pass"
              ? "Your pass"
              : view === "edit"
                ? "Edit details"
                : "Register"}
        </h1>
        <p className="mt-1.5 text-sm text-[#99a1af] sm:text-base">
          {SITE.workshopTitle}
        </p>

        {showTabs ? (
          <div
            role="tablist"
            aria-label="Account action"
            className="mx-auto mt-6 inline-grid w-full max-w-xs grid-cols-2 rounded-xl border border-white/10 bg-[#0c0b14] p-1"
          >
            {(
              [
                { id: "register", label: "New Registration" },
                { id: "login", label: "Sign in" },
              ] as const
            ).map((tab) => {
              const active = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setView(tab.id);
                    setFormError(null);
                    setFieldErrors({});
                  }}
                  className={cn(
                    "min-h-10 cursor-pointer rounded-lg text-sm font-semibold transition-all duration-150",
                    active
                      ? "bg-[#7c3aed] text-white shadow-[0_0_20px_-6px_rgba(124,58,237,0.8)]"
                      : "text-[#99a1af] hover:text-[#f4f4f7]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {!dbConfigured && view !== "pass" ? (
        <div
          role="status"
          className="no-print mt-6 flex items-start gap-3 rounded-xl border border-[#f59e0b]/35 bg-[#f59e0b]/8 p-4 text-sm text-[#fde68a]"
        >
          <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#f59e0b]" aria-hidden="true" />
          <p className="text-xs leading-relaxed">
            Database (<code className="font-mono">MONGODB_URI</code>) is not
            configured yet.
          </p>
        </div>
      ) : null}

      {/* Main Card */}
      <div className="relative mt-7 rounded-2xl border border-[#7c3aed]/35 bg-[#0c0b14]/95 p-6 shadow-[0_24px_80px_-24px_rgba(124,58,237,0.35)] sm:p-8">
        <CornerCropMarks color="rgba(0,255,223,0.4)" />

        <AnimatePresence mode="wait">
          {/* SIGN IN (PHONE + PASSWORD) */}
          {view === "login" ? (
            <motion.form
              key="view-login"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: easeOut }}
              onSubmit={handleLogin}
              className="space-y-5"
              noValidate
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00ffdf]/35 bg-[#00ffdf]/10 text-[#00ffdf]">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-[#f4f4f7]">
                    Already registered?
                  </h2>
                  <p className="mt-1 text-sm text-[#99a1af]">
                    Sign in with your mobile number and password to view or edit
                    your QR workshop pass.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-phone">
                  Mobile number <span className="text-[#00ffdf]">*</span>
                </Label>
                <div className="flex items-stretch gap-2">
                  <span
                    aria-hidden="true"
                    className="flex min-h-12 items-center rounded-xl border border-white/12 bg-[#0e0d19] px-3.5 font-mono text-sm font-medium text-[#c7c9d4]"
                  >
                    +91
                  </span>
                  <Input
                    id="login-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="98765 43210"
                    maxLength={14}
                    value={phoneInput}
                    onChange={(e) => {
                      setPhoneInput(e.target.value.replace(/[^\d\s]/g, ""));
                      clearFieldError("phone");
                    }}
                    className="font-mono tracking-wider"
                    aria-invalid={Boolean(fieldErrors.phone)}
                  />
                </div>
                {fieldErrors.phone ? (
                  <p role="alert" className="text-xs text-[#fca5a5]">
                    {fieldErrors.phone}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">
                  Password <span className="text-[#00ffdf]">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearFieldError("password");
                    }}
                    className="pr-12"
                    aria-invalid={Boolean(fieldErrors.password)}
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
                {fieldErrors.password ? (
                  <p role="alert" className="text-xs text-[#fca5a5]">
                    {fieldErrors.password}
                  </p>
                ) : null}
              </div>

              {formError ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[#ef4444]/35 bg-[#ef4444]/10 p-3 text-sm text-[#fca5a5]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              ) : null}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={submitting || !dbConfigured}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in to view pass
                    <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                  </>
                )}
              </Button>
            </motion.form>
          ) : null}

          {/* REGISTER & EDIT FORM (NO EMAIL, NO COLLEGE) */}
          {view === "register" || view === "edit" ? (
            <motion.form
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: easeOut }}
              onSubmit={view === "edit" ? handleSaveEdit : handleRegister}
              className="space-y-5"
              noValidate
            >
              {/* Phone + Password only when registering */}
              {view === "register" ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="reg-phone">
                      Mobile number <span className="text-[#00ffdf]">*</span>
                    </Label>
                    <div className="flex items-stretch gap-2">
                      <span
                        aria-hidden="true"
                        className="flex min-h-12 items-center rounded-xl border border-white/12 bg-[#0e0d19] px-3.5 font-mono text-sm font-medium text-[#c7c9d4]"
                      >
                        +91
                      </span>
                      <Input
                        id="reg-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        placeholder="98765 43210"
                        maxLength={14}
                        value={phoneInput}
                        onChange={(e) => {
                          setPhoneInput(e.target.value.replace(/[^\d\s]/g, ""));
                          clearFieldError("phone");
                        }}
                        className="font-mono tracking-wider"
                        aria-invalid={Boolean(fieldErrors.phone)}
                      />
                    </div>
                    {fieldErrors.phone ? (
                      <p role="alert" className="text-xs text-[#fca5a5]">
                        {fieldErrors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="reg-password">
                        Create password <span className="text-[#00ffdf]">*</span>
                      </Label>
                      <div className="relative">
                        <Input
                          id="reg-password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
                          placeholder="Min. 6 characters"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            clearFieldError("password");
                          }}
                          className="pr-11"
                          aria-invalid={Boolean(fieldErrors.password)}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((s) => !s)}
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                          className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#99a1af] hover:bg-white/6 hover:text-white"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Eye className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                      {fieldErrors.password ? (
                        <p role="alert" className="text-xs text-[#fca5a5]">
                          {fieldErrors.password}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-confirm">
                        Confirm password <span className="text-[#00ffdf]">*</span>
                      </Label>
                      <Input
                        id="reg-confirm"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Re-enter password"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          clearFieldError("confirmPassword");
                        }}
                        aria-invalid={Boolean(fieldErrors.confirmPassword)}
                      />
                      {fieldErrors.confirmPassword ? (
                        <p role="alert" className="text-xs text-[#fca5a5]">
                          {fieldErrors.confirmPassword}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-1" />
                </>
              ) : registration ? (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#10b981]/30 bg-[#10b981]/8 px-4 py-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BadgeCheck className="h-5 w-5 shrink-0 text-[#34d399]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#34d399]">
                        Signed in as
                      </p>
                      <p className="truncate font-mono text-sm font-semibold text-[#f4f4f7]">
                        {formatPhoneDisplay(registration.phone)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="full-name">
                  Full name <span className="text-[#00ffdf]">*</span>
                </Label>
                <Input
                  id="full-name"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearFieldError("fullName");
                  }}
                  aria-invalid={Boolean(fieldErrors.fullName)}
                />
                {fieldErrors.fullName ? (
                  <p role="alert" className="text-xs text-[#fca5a5]">
                    {fieldErrors.fullName}
                  </p>
                ) : null}
              </div>

              {/* Department */}
              <div className="space-y-2">
                <Label htmlFor="department-select">
                  Department <span className="text-[#00ffdf]">*</span>
                </Label>
                <Select
                  value={selectedDept}
                  onValueChange={(val) => {
                    setSelectedDept(val);
                    clearFieldError("department");
                  }}
                >
                  <SelectTrigger
                    id="department-select"
                    aria-invalid={Boolean(fieldErrors.department)}
                  >
                    <SelectValue placeholder="Select your department" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedDept === "Other" ? (
                  <Input
                    id="custom-department"
                    placeholder="Enter your department name"
                    value={customDept}
                    onChange={(e) => {
                      setCustomDept(e.target.value);
                      clearFieldError("department");
                    }}
                    className="mt-2"
                  />
                ) : null}
                {fieldErrors.department ? (
                  <p role="alert" className="text-xs text-[#fca5a5]">
                    {fieldErrors.department}
                  </p>
                ) : null}
              </div>

              {/* Year + Roll number */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="year-select">
                    Year of study <span className="text-[#00ffdf]">*</span>
                  </Label>
                  <Select
                    value={year}
                    onValueChange={(val) => setYear(val as StudyYear)}
                  >
                    <SelectTrigger id="year-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STUDY_YEARS.map((y) => (
                        <SelectItem key={y} value={y}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="roll-number">Roll number (optional)</Label>
                  <Input
                    id="roll-number"
                    placeholder="e.g. 24CS8012"
                    value={rollNumber}
                    maxLength={24}
                    onChange={(e) => setRollNumber(e.target.value.toUpperCase())}
                    className="font-mono uppercase"
                  />
                </div>
              </div>

              {/* Design experience */}
              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#e5e7eb]">
                  Design experience <span className="text-[#00ffdf]">*</span>
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {EXPERIENCE_LEVELS.map((lvl) => {
                    const active = experience === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setExperience(lvl)}
                        className={cn(
                          "min-h-11 rounded-xl border px-2 text-xs sm:text-sm font-medium cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#00ffdf]",
                          active
                            ? "border-[#00ffdf]/70 bg-[#00ffdf]/14 text-[#00ffdf]"
                            : "border-white/12 bg-[#07060b] text-[#99a1af] hover:border-white/24 hover:text-[#f4f4f7]"
                        )}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Checkboxes */}
              <div className="space-y-3 pt-1">
                <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-white/8 bg-[#07060b]/70 px-3.5 py-2.5 transition-colors hover:border-white/18">
                  <Checkbox
                    id="bring-laptop"
                    checked={bringLaptop}
                    onCheckedChange={(checked) => setBringLaptop(checked === true)}
                  />
                  <span className="flex items-center gap-2 text-sm text-[#e5e7eb]">
                    <Laptop className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                    I&apos;ll bring a laptop
                  </span>
                </label>

                <div className="space-y-1.5">
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-white/8 bg-[#07060b]/70 px-3.5 py-2.5 transition-colors hover:border-white/18">
                    <Checkbox
                      id="consent-contact"
                      checked={consentContact}
                      onCheckedChange={(checked) => {
                        setConsentContact(checked === true);
                        clearFieldError("consentContact");
                      }}
                    />
                    <span className="text-sm text-[#e5e7eb]">
                      My details are correct; contact me{" "}
                      <span className="text-[#00ffdf]">*</span>
                    </span>
                  </label>
                  {fieldErrors.consentContact ? (
                    <p role="alert" className="px-1 text-xs text-[#fca5a5]">
                      {fieldErrors.consentContact}
                    </p>
                  ) : null}
                </div>
              </div>

              {formError ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[#ef4444]/35 bg-[#ef4444]/10 p-3 text-sm text-[#fca5a5]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              ) : null}

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                {view === "edit" ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="sm:w-auto"
                    onClick={() => setView("pass")}
                  >
                    Cancel
                  </Button>
                ) : null}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full flex-1"
                  disabled={submitting || !dbConfigured}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                      Saving…
                    </>
                  ) : (
                    <>
                      {view === "edit"
                        ? "Update registration"
                        : "Complete registration"}
                      <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            </motion.form>
          ) : null}

          {/* CONFIRMED PASS */}
          {view === "pass" && registration ? (
            <motion.div
              key="view-pass"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: easeOut }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10b981]/40 bg-[#10b981]/12 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#34d399]">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Confirmed
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-[#f4f4f7]">
                    {registration.fullName}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#99a1af]">
                    {SITE.workshopTitle}
                  </p>
                </div>
                <div className="hidden sm:block shrink-0">
                  <MntcLogo compact />
                </div>
              </div>

              <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                <div className="rounded-2xl bg-white p-3.5 shadow-lg shrink-0">
                  <QRCodeSVG
                    value={`MNTC-GD|${registration.regCode}|${registration.fullName}`}
                    size={128}
                    level="M"
                    bgColor="#ffffff"
                    fgColor="#08070d"
                  />
                </div>

                <dl className="grid w-full grid-cols-2 gap-x-4 gap-y-4 text-sm">
                  <div className="col-span-2">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#99a1af]">
                      Registration ID
                    </dt>
                    <dd className="mt-1 flex items-center gap-2">
                      <span className="font-mono text-lg font-bold tracking-wider text-[#00ffdf]">
                        {registration.regCode}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        aria-label="Copy registration ID"
                        className="no-print inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#c7c9d4] transition-colors hover:border-[#00ffdf]/50 hover:text-[#00ffdf]"
                      >
                        {copiedCode ? (
                          <Check className="h-3.5 w-3.5 text-[#34d399]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#99a1af]">
                      Mobile
                    </dt>
                    <dd className="mt-0.5 font-mono text-xs sm:text-sm text-[#f4f4f7]">
                      {formatPhoneDisplay(registration.phone)}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#99a1af]">
                      Year
                    </dt>
                    <dd className="mt-0.5 text-[#f4f4f7]">{registration.year}</dd>
                  </div>

                  <div className="col-span-2">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#99a1af]">
                      Department
                    </dt>
                    <dd className="mt-0.5 text-[#f4f4f7]">
                      {registration.department}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#99a1af]">
                      Experience
                    </dt>
                    <dd className="mt-0.5 text-[#f4f4f7]">
                      {registration.experience}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#99a1af]">
                      Laptop
                    </dt>
                    <dd className="mt-0.5 text-[#f4f4f7]">
                      {registration.bringLaptop ? "Bringing laptop" : "Not bringing"}
                    </dd>
                  </div>

                  {registration.rollNumber ? (
                    <div className="col-span-2">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#99a1af]">
                        Roll number
                      </dt>
                      <dd className="mt-0.5 font-mono text-[#f4f4f7]">
                        {registration.rollNumber}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <p className="rounded-xl border border-dashed border-white/14 bg-[#07060b]/60 px-4 py-3 text-center text-xs text-[#99a1af]">
                {SITE.scheduleLabel} · Keep this pass handy at check-in.
              </p>

              <div className="no-print flex flex-col gap-2.5 sm:flex-row">
                <Button
                  variant="cyan"
                  size="md"
                  className="flex-1"
                  onClick={() => window.print()}
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Print / Save pass
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => {
                    populateFormFromReg(registration);
                    setView("edit");
                  }}
                >
                  <PencilLine className="h-4 w-4" aria-hidden="true" />
                  Edit details
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  onClick={handleSignOut}
                  aria-label="Sign out"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign out
                </Button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
