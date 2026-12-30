"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Eye,
  EyeOff,
  Laptop,
  Loader2,
  Lock,
} from "lucide-react";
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
import { WorkshopPass } from "@/components/workshop-pass";
import { StudioCropMarks } from "@/components/studio-graphics";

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

  // Auth inputs
  const [phoneInput, setPhoneInput] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  // Profile fields (STRICTLY: NO Email, NO College, NO 2nd checkbox, Years 1-3 only, clean engineering branches only)
  const [fullName, setFullName] = React.useState(
    initialRegistration?.fullName ?? ""
  );
  const [selectedDept, setSelectedDept] = React.useState(() => {
    const existing = initialRegistration?.department ?? "";
    return (DEPARTMENTS as readonly string[]).includes(existing) ? existing : "";
  });
  const [year, setYear] = React.useState<StudyYear>(() => {
    const y = initialRegistration?.year;
    return y && (STUDY_YEARS as readonly string[]).includes(y) ? y : "1st";
  });
  const [rollNumber, setRollNumber] = React.useState(
    initialRegistration?.rollNumber ?? ""
  );
  const [experience, setExperience] = React.useState<ExperienceLevel>(
    initialRegistration?.experience ?? "Beginner"
  );
  const [bringLaptop, setBringLaptop] = React.useState(
    initialRegistration?.bringLaptop ?? false
  );

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {}
  );
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  function populateFormFromReg(reg: RegistrationDTO) {
    setFullName(reg.fullName);
    setSelectedDept(
      (DEPARTMENTS as readonly string[]).includes(reg.department)
        ? reg.department
        : ""
    );
    setYear(
      (STUDY_YEARS as readonly string[]).includes(reg.year) ? reg.year : "1st"
    );
    setRollNumber(reg.rollNumber ?? "");
    setExperience(reg.experience);
    setBringLaptop(reg.bringLaptop);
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
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    } else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(fullName.trim())) {
      errors.fullName = "Please use letters and spaces only.";
    }
    if (!selectedDept) {
      errors.department = "Please select your department.";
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
          department: selectedDept,
          year,
          rollNumber: rollNumber.trim(),
          experience,
          bringLaptop,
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
      toast.success("Seat locked! Here is your workshop pass.");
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
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    } else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(fullName.trim())) {
      errors.fullName = "Please use letters and spaces only.";
    }
    if (!selectedDept) {
      errors.department = "Please select your department.";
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
          department: selectedDept,
          year,
          rollNumber: rollNumber.trim(),
          experience,
          bringLaptop,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data.error ?? "Could not update registration.");
        return;
      }

      setRegistration(data.registration);
      toast.success("Details updated!");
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
    setYear("1st");
    setRollNumber("");
    setExperience("Beginner");
    setBringLaptop(false);
    setFieldErrors({});
    setFormError(null);
    setView("register");
  }

  const showTabs = view === "register" || view === "login";

  return (
    <div
      className={cn(
        "mx-auto w-full px-4 py-10 sm:px-6 sm:py-14",
        view === "pass" ? "max-w-3xl" : "max-w-xl"
      )}
    >
      <div className="no-print text-center">
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111115] bg-[#ffb820] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#111115] studio-shadow-sm">
          {SITE.clubShort} · {SITE.institute}
        </span>

        <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] text-[#111115] sm:text-5xl">
          {view === "login" ? (
            <>
              Welcome{" "}
              <span className="font-serif font-normal italic text-[#c81e6e]">
                back
              </span>
            </>
          ) : view === "pass" ? (
            <>
              Your{" "}
              <span className="font-serif font-normal italic text-[#3b1e6d]">
                studio pass
              </span>
            </>
          ) : view === "edit" ? (
            "Edit details"
          ) : (
            <>
              Claim your{" "}
              <span className="font-serif font-normal italic text-[#c81e6e]">
                seat
              </span>
            </>
          )}
        </h1>

        <p className="mt-2 text-sm font-medium text-[#52515c] sm:text-base">
          {SITE.workshopTitle} · Free Entry
        </p>

        {showTabs ? (
          <div
            role="tablist"
            aria-label="Account action"
            className="mx-auto mt-6 inline-grid w-full max-w-xs grid-cols-2 rounded-xl border-2 border-[#111115] bg-white p-1 studio-shadow-sm"
          >
            {(
              [
                { id: "register", label: "Register" },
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
                    "min-h-10 cursor-pointer rounded-lg border-2 text-sm font-bold transition-all duration-150",
                    active
                      ? "border-[#111115] bg-[#38e57c] text-[#111115]"
                      : "border-transparent text-[#52515c] hover:text-[#111115]"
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
          className="no-print mt-6 flex items-start gap-3 rounded-xl border-2 border-[#111115] bg-[#fff5db] p-4 text-sm text-[#111115] studio-shadow-sm"
        >
          <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#b45309]" aria-hidden="true" />
          <p className="text-xs font-medium leading-relaxed">
            Database (<code className="font-mono font-bold">MONGODB_URI</code>)
            is not configured yet.
          </p>
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        {view === "pass" && registration ? (
          <motion.div
            key="view-pass"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: easeOut }}
            className="mt-7"
          >
            <WorkshopPass
              registration={registration}
              onEdit={() => {
                populateFormFromReg(registration);
                setView("edit");
              }}
              onSignOut={handleSignOut}
            />
          </motion.div>
        ) : (
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: easeOut }}
            className="relative mt-7 p-1.5 sm:p-2"
          >
            <StudioCropMarks />

            <div className="overflow-hidden rounded-2xl border-2 border-[#111115] bg-white studio-shadow-lg">
              {/* Mini studio artboard window header */}
              <div className="flex items-center justify-between border-b-2 border-[#111115] bg-[#111115] px-4 py-2.5 text-[#f7f3e8]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff3b9a]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffb820]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#38e57c]" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f7f3e8]/80">
                  {view === "login"
                    ? "pass-lookup.fig"
                    : view === "edit"
                      ? "edit-profile.fig"
                      : "registration-form.fig"}
                </span>
                <span className="font-mono text-[10px] text-[#38e57c]">
                  100%
                </span>
              </div>

              {/* SIGN IN */}
              {view === "login" ? (
                <form
                  onSubmit={handleLogin}
                  className="space-y-5 p-6 sm:p-8"
                  noValidate
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111115] bg-[#e0fafc] text-[#111115]">
                      <Lock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-lg font-extrabold text-[#111115]">
                        Access your pass
                      </h2>
                      <p className="mt-0.5 text-sm text-[#52515c]">
                        Enter your registered mobile number and password.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-phone">
                      Mobile number <span className="text-[#c81e6e]">*</span>
                    </Label>
                    <div className="flex items-stretch gap-2">
                      <span
                        aria-hidden="true"
                        className="flex min-h-12 items-center rounded-xl border-2 border-[#111115] bg-[#f7f3e8] px-3.5 font-mono text-sm font-bold text-[#111115]"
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
                      <p role="alert" className="text-xs font-semibold text-[#dc2626]">
                        {fieldErrors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password">
                      Password <span className="text-[#c81e6e]">*</span>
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
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#52515c] hover:bg-[#f7f3e8] hover:text-[#111115]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {fieldErrors.password ? (
                      <p role="alert" className="text-xs font-semibold text-[#dc2626]">
                        {fieldErrors.password}
                      </p>
                    ) : null}
                  </div>

                  {formError ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border-2 border-[#111115] bg-[#fee2e2] p-3 text-sm font-semibold text-[#991b1b]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  ) : null}

                  <Button
                    type="submit"
                    variant="acid"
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
                        Open my pass
                        <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                      </>
                    )}
                  </Button>
                </form>
              ) : (
                /* REGISTER / EDIT FORM */
                <form
                  onSubmit={view === "edit" ? handleSaveEdit : handleRegister}
                  className="space-y-5 p-6 sm:p-8"
                  noValidate
                >
                  {view === "register" ? (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="reg-phone">
                          Mobile number <span className="text-[#c81e6e]">*</span>
                        </Label>
                        <div className="flex items-stretch gap-2">
                          <span
                            aria-hidden="true"
                            className="flex min-h-12 items-center rounded-xl border-2 border-[#111115] bg-[#f7f3e8] px-3.5 font-mono text-sm font-bold text-[#111115]"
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
                              setPhoneInput(
                                e.target.value.replace(/[^\d\s]/g, "")
                              );
                              clearFieldError("phone");
                            }}
                            className="font-mono tracking-wider"
                            aria-invalid={Boolean(fieldErrors.phone)}
                          />
                        </div>
                        {fieldErrors.phone ? (
                          <p role="alert" className="text-xs font-semibold text-[#dc2626]">
                            {fieldErrors.phone}
                          </p>
                        ) : null}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="reg-password">
                            Password <span className="text-[#c81e6e]">*</span>
                          </Label>
                          <div className="relative">
                            <Input
                              id="reg-password"
                              type={showPassword ? "text" : "password"}
                              autoComplete="new-password"
                              placeholder="Min. 6 chars"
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
                              className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#52515c] hover:bg-[#f7f3e8] hover:text-[#111115]"
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <Eye className="h-4 w-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                          {fieldErrors.password ? (
                            <p role="alert" className="text-xs font-semibold text-[#dc2626]">
                              {fieldErrors.password}
                            </p>
                          ) : null}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="reg-confirm">
                            Confirm <span className="text-[#c81e6e]">*</span>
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
                            <p role="alert" className="text-xs font-semibold text-[#dc2626]">
                              {fieldErrors.confirmPassword}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div className="pass-perforation h-0.5 w-full opacity-25" />
                    </>
                  ) : registration ? (
                    <div className="flex items-center gap-2.5 rounded-xl border-2 border-[#111115] bg-[#e0fbea] px-4 py-3">
                      <BadgeCheck className="h-5 w-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0f766e]">
                          Signed in as
                        </p>
                        <p className="font-mono text-sm font-bold text-[#111115]">
                          {formatPhoneDisplay(registration.phone)}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <div className="space-y-2">
                    <Label htmlFor="full-name">
                      Full name <span className="text-[#c81e6e]">*</span>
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
                      <p role="alert" className="text-xs font-semibold text-[#dc2626]">
                        {fieldErrors.fullName}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department-select">
                      Department <span className="text-[#c81e6e]">*</span>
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
                        <SelectValue placeholder="Select your branch" />
                      </SelectTrigger>
                      <SelectContent>
                        {DEPARTMENTS.map((dept) => (
                          <SelectItem key={dept} value={dept}>
                            {dept}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldErrors.department ? (
                      <p role="alert" className="text-xs font-semibold text-[#dc2626]">
                        {fieldErrors.department}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="year-select">
                        Year of study <span className="text-[#c81e6e]">*</span>
                      </Label>
                      <div
                        role="radiogroup"
                        aria-label="Year of study"
                        className="grid grid-cols-3 gap-2"
                      >
                        {STUDY_YEARS.map((y) => {
                          const active = year === y;
                          return (
                            <button
                              key={y}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setYear(y)}
                              className={cn(
                                "min-h-12 cursor-pointer rounded-xl border-2 border-[#111115] font-mono text-sm font-bold transition-all duration-150",
                                active
                                  ? "bg-[#ffb820] text-[#111115] studio-shadow-sm -translate-y-0.5"
                                  : "bg-white text-[#52515c] hover:bg-[#fff5db] hover:text-[#111115]"
                              )}
                            >
                              {y}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="roll-number">Roll number (optional)</Label>
                      <Input
                        id="roll-number"
                        placeholder="e.g. 24CS8012"
                        value={rollNumber}
                        maxLength={24}
                        onChange={(e) =>
                          setRollNumber(e.target.value.toUpperCase())
                        }
                        className="font-mono uppercase"
                      />
                    </div>
                  </div>

                  <fieldset className="space-y-2">
                    <legend className="text-sm font-bold text-[#111115]">
                      Design experience <span className="text-[#c81e6e]">*</span>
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
                              "min-h-11 cursor-pointer rounded-xl border-2 border-[#111115] px-2 text-xs sm:text-sm font-bold transition-all duration-150",
                              active
                                ? "bg-[#38e57c] text-[#111115] studio-shadow-sm -translate-y-0.5"
                                : "bg-white text-[#52515c] hover:bg-[#e0fbea] hover:text-[#111115]"
                            )}
                          >
                            {lvl}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Single checkbox only (2nd checkbox removed completely) */}
                  <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 border-[#111115] bg-[#f7f3e8] px-4 py-2.5 transition-colors hover:bg-[#fff5db]">
                    <Checkbox
                      id="bring-laptop"
                      checked={bringLaptop}
                      onCheckedChange={(checked) =>
                        setBringLaptop(checked === true)
                      }
                    />
                    <span className="flex items-center gap-2 text-sm font-bold text-[#111115]">
                      <Laptop className="h-4 w-4 text-[#3b1e6d]" aria-hidden="true" />
                      I&apos;ll bring a laptop
                    </span>
                  </label>

                  {formError ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border-2 border-[#111115] bg-[#fee2e2] p-3 text-sm font-semibold text-[#991b1b]"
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
                        onClick={() => setView("pass")}
                      >
                        Cancel
                      </Button>
                    ) : null}
                    <Button
                      type="submit"
                      variant="acid"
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
                            ? "Update pass"
                            : "Complete registration"}
                          <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
