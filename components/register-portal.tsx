"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signOut as firebaseSignOut,
  type ConfirmationResult,
} from "firebase/auth";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Check,
  Copy,
  Laptop,
  Loader2,
  LogOut,
  PencilLine,
  Phone,
  Printer,
  RefreshCw,
  ShieldCheck,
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
import {
  getFirebaseClientAuth,
  isFirebaseClientConfigured,
  type FirebaseWebConfig,
} from "@/lib/firebase-client";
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

type Step = "phone" | "otp" | "form" | "pass";

interface RegisterPortalProps {
  initialPhone: string | null;
  initialRegistration: RegistrationDTO | null;
  dbConfigured: boolean;
  firebaseAdminConfigured: boolean;
  firebaseWebConfig: FirebaseWebConfig | null;
}

const easeOut = [0.22, 1, 0.36, 1] as const;

export function RegisterPortal({
  initialPhone,
  initialRegistration,
  dbConfigured,
  firebaseAdminConfigured,
  firebaseWebConfig,
}: RegisterPortalProps) {
  const firebaseClientReady = isFirebaseClientConfigured(firebaseWebConfig);
  const otpAvailable = firebaseClientReady && firebaseAdminConfigured;

  const [step, setStep] = React.useState<Step>(() => {
    if (initialRegistration) return "pass";
    if (initialPhone) return "form";
    return "phone";
  });

  // Auth / OTP state
  const [phoneDigits, setPhoneDigits] = React.useState("");
  const [verifiedPhone, setVerifiedPhone] = React.useState<string | null>(initialPhone);
  const [otpDigits, setOtpDigits] = React.useState<string[]>(["", "", "", "", "", ""]);
  const [resendCooldown, setResendCooldown] = React.useState(0);
  const [authError, setAuthError] = React.useState<string | null>(null);
  const [sendingOtp, setSendingOtp] = React.useState(false);
  const [verifyingOtp, setVerifyingOtp] = React.useState(false);
  const confirmationRef = React.useRef<ConfirmationResult | null>(null);
  const recaptchaRef = React.useRef<RecaptchaVerifier | null>(null);
  const otpInputRefs = React.useRef<Array<HTMLInputElement | null>>([]);

  // Registration state
  const [registration, setRegistration] = React.useState<RegistrationDTO | null>(
    initialRegistration
  );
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

  // Resend timer countdown
  React.useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  // Cleanup reCAPTCHA instance on unmount
  React.useEffect(() => {
    return () => {
      if (recaptchaRef.current) {
        recaptchaRef.current.clear();
        recaptchaRef.current = null;
      }
    };
  }, []);

  function getOrCreateRecaptcha(): RecaptchaVerifier {
    const auth = getFirebaseClientAuth(firebaseWebConfig);
    if (!recaptchaRef.current) {
      recaptchaRef.current = new RecaptchaVerifier(auth, "recaptcha-container", {
        size: "invisible",
        callback: () => {},
      });
    }
    return recaptchaRef.current;
  }

  function resetRecaptcha() {
    if (recaptchaRef.current) {
      try {
        recaptchaRef.current.clear();
      } catch {
        // Ignore clear errors during teardown
      }
      recaptchaRef.current = null;
    }
  }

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

  async function handleSendOtp(e?: React.FormEvent) {
    e?.preventDefault();
    setAuthError(null);

    const normalized = normalizePhone(phoneDigits);
    if (!normalized) {
      setAuthError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!otpAvailable) {
      setAuthError(
        "SMS OTP login is awaiting Firebase Phone Auth configuration from the admin."
      );
      return;
    }

    setSendingOtp(true);
    try {
      const auth = getFirebaseClientAuth(firebaseWebConfig);
      const verifier = getOrCreateRecaptcha();
      const result = await signInWithPhoneNumber(auth, normalized, verifier);
      confirmationRef.current = result;
      setOtpDigits(["", "", "", "", "", ""]);
      setResendCooldown(30);
      setStep("otp");
      toast.success(`OTP sent to ${formatPhoneDisplay(normalized)}`);
      setTimeout(() => otpInputRefs.current[0]?.focus(), 120);
    } catch (err: unknown) {
      resetRecaptcha();
      const code =
        err && typeof err === "object" && "code" in err
          ? String((err as { code: string }).code)
          : "";
      if (code === "auth/too-many-requests") {
        setAuthError("Too many OTP requests. Please wait a minute and try again.");
      } else if (code === "auth/invalid-phone-number") {
        setAuthError("That mobile number appears invalid. Please check and retry.");
      } else if (code === "auth/captcha-check-failed") {
        setAuthError("Verification check failed. Please refresh and try again.");
      } else {
        setAuthError(
          err instanceof Error
            ? err.message
            : "Could not send OTP right now. Please try again."
        );
      }
    } finally {
      setSendingOtp(false);
    }
  }

  function handleOtpChange(index: number, raw: string) {
    const digitsOnly = raw.replace(/\D/g, "");
    if (!digitsOnly) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    if (digitsOnly.length > 1) {
      // Handle pasted OTP code cleanly
      const next = [...otpDigits];
      for (let i = 0; i < 6; i++) {
        if (index + i < 6 && digitsOnly[i] !== undefined) {
          next[index + i] = digitsOnly[i];
        }
      }
      setOtpDigits(next);
      const focusIdx = Math.min(5, index + digitsOnly.length);
      otpInputRefs.current[focusIdx]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = digitsOnly;
      return next;
    });
    if (index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  }

  function handleOtpKeyDown(
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  }

  async function handleVerifyOtp(e?: React.FormEvent) {
    e?.preventDefault();
    setAuthError(null);
    const code = otpDigits.join("");
    if (code.length !== 6) {
      setAuthError("Enter the 6-digit OTP sent to your mobile.");
      return;
    }
    if (!confirmationRef.current) {
      setAuthError("OTP session expired. Please request a new code.");
      setStep("phone");
      return;
    }

    setVerifyingOtp(true);
    try {
      const credential = await confirmationRef.current.confirm(code);
      const idToken = await credential.user.getIdToken(true);

      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error ?? "Failed to verify OTP session.");
        return;
      }

      setVerifiedPhone(data.phone);
      if (data.registration) {
        setRegistration(data.registration);
        populateFormFromReg(data.registration);
        toast.success("Welcome back! Here is your workshop pass.");
        setStep("pass");
      } else {
        toast.success("Mobile number verified! Complete your registration.");
        setStep("form");
      }
    } catch (err: unknown) {
      const errCode =
        err && typeof err === "object" && "code" in err
          ? String((err as { code: string }).code)
          : "";
      if (errCode === "auth/invalid-verification-code") {
        setAuthError("Incorrect OTP. Please check the 6-digit code and retry.");
      } else if (errCode === "auth/code-expired") {
        setAuthError("This OTP has expired. Tap Resend OTP for a fresh code.");
      } else {
        setAuthError("Could not verify OTP. Please try again.");
      }
    } finally {
      setVerifyingOtp(false);
    }
  }

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    if (firebaseClientReady) {
      try {
        await firebaseSignOut(getFirebaseClientAuth(firebaseWebConfig));
      } catch {
        // Ignore client signout failure
      }
    }
    setVerifiedPhone(null);
    setRegistration(null);
    setPhoneDigits("");
    setOtpDigits(["", "", "", "", "", ""]);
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
    setAuthError(null);
    confirmationRef.current = null;
    resetRecaptcha();
    setStep("phone");
  }

  function validateClientForm(): Record<string, string> {
    const errors: Record<string, string> = {};
    const deptValue =
      selectedDept === "Other" ? customDept.trim() : selectedDept.trim();

    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    } else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(fullName.trim())) {
      errors.fullName = "Please use letters and spaces only.";
    }
    if (deptValue.length < 2) {
      errors.department = "Please select or enter your department.";
    }
    if (!consentContact) {
      errors.consentContact =
        "Please confirm your details are correct so we can contact you.";
    }
    return errors;
  }

  async function handleSubmitRegistration(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);

    const errors = validateClientForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    const department =
      selectedDept === "Other" ? customDept.trim() : selectedDept.trim();

    setSubmitting(true);
    try {
      const endpoint = registration
        ? "/api/registrations/me"
        : "/api/registrations";
      const method = registration ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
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
        setFormError(data.error ?? "Could not save your registration.");
        return;
      }

      setRegistration(data.registration);
      toast.success(
        registration
          ? "Registration updated!"
          : "You're registered for the GD & UI/UX Workshop!"
      );
      setStep("pass");
    } catch {
      setFormError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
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

  const currentStepNumber =
    step === "phone" || step === "otp" ? 1 : step === "form" ? 2 : 3;

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Invisible reCAPTCHA anchor for Firebase Phone Auth */}
      <div id="recaptcha-container" className="hidden" />

      <div className="no-print text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#00ffdf]">
          {SITE.clubShort} · {SITE.institute}
        </p>
        <h1 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[#f4f4f7] sm:text-4xl">
          Register
        </h1>
        <p className="mt-1.5 text-sm text-[#99a1af] sm:text-base">
          {SITE.workshopTitle}
        </p>

        {/* Clean 3-step progress indicator */}
        <ol
          aria-label="Registration progress"
          className="mt-6 flex items-center justify-center gap-2 sm:gap-3 text-xs font-mono"
        >
          {[
            { num: 1, label: "Phone OTP" },
            { num: 2, label: "Details" },
            { num: 3, label: "Pass" },
          ].map((s, idx) => {
            const done = currentStepNumber > s.num;
            const active = currentStepNumber === s.num;
            return (
              <li key={s.num} className="flex items-center gap-2 sm:gap-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 transition-colors",
                    active &&
                      "border-[#00ffdf]/60 bg-[#00ffdf]/12 text-[#00ffdf]",
                    done &&
                      "border-[#10b981]/50 bg-[#10b981]/12 text-[#34d399]",
                    !active &&
                      !done &&
                      "border-white/10 bg-white/3 text-[#6a7282]"
                  )}
                >
                  {done ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <span>{s.num}</span>
                  )}
                  <span>{s.label}</span>
                </span>
                {idx < 2 ? (
                  <span
                    aria-hidden="true"
                    className="h-px w-4 bg-white/15 sm:w-6"
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Config status notices (only shown when keys aren't connected yet) */}
      {!otpAvailable && step === "phone" ? (
        <div
          role="status"
          className="no-print mt-6 flex items-start gap-3 rounded-xl border border-[#f59e0b]/35 bg-[#f59e0b]/8 p-4 text-sm text-[#fde68a]"
        >
          <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#f59e0b]" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-[#fef3c7]">
              SMS OTP setup pending
            </p>
            <p className="text-xs leading-relaxed text-[#fde68a]/85">
              Firebase Phone Auth environment variables aren&apos;t connected on
              this deployment yet. Once the organiser adds{" "}
              <code className="font-mono">NEXT_PUBLIC_FIREBASE_*</code> and{" "}
              <code className="font-mono">FIREBASE_*</code> keys, real SMS OTP
              verification goes live immediately.
            </p>
          </div>
        </div>
      ) : null}

      {!dbConfigured && step === "form" ? (
        <div
          role="status"
          className="no-print mt-6 flex items-start gap-3 rounded-xl border border-[#f59e0b]/35 bg-[#f59e0b]/8 p-4 text-sm text-[#fde68a]"
        >
          <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#f59e0b]" aria-hidden="true" />
          <p className="text-xs leading-relaxed">
            Database (<code className="font-mono">MONGODB_URI</code>) is not
            configured yet. Submissions cannot be saved until it is added.
          </p>
        </div>
      ) : null}

      {/* Main animated card */}
      <div className="relative mt-7 rounded-2xl border border-[#7c3aed]/35 bg-[#0c0b14]/95 p-6 shadow-[0_24px_80px_-24px_rgba(124,58,237,0.35)] sm:p-8">
        <CornerCropMarks color="rgba(0,255,223,0.4)" />

        <AnimatePresence mode="wait">
          {/* STEP 1: PHONE NUMBER */}
          {step === "phone" ? (
            <motion.form
              key="step-phone"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: easeOut }}
              onSubmit={handleSendOtp}
              className="space-y-5"
              noValidate
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00ffdf]/35 bg-[#00ffdf]/10 text-[#00ffdf]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-[#f4f4f7]">
                    Sign in with your mobile number
                  </h2>
                  <p className="mt-1 text-sm text-[#99a1af]">
                    We&apos;ll send a 6-digit SMS OTP to verify your number. No
                    email or password required.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone-input">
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
                    id="phone-input"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="98765 43210"
                    maxLength={14}
                    value={phoneDigits}
                    onChange={(e) => {
                      setPhoneDigits(e.target.value.replace(/[^\d\s]/g, ""));
                      setAuthError(null);
                    }}
                    className="font-mono tracking-wider"
                    aria-invalid={Boolean(authError)}
                    aria-describedby={authError ? "phone-error" : "phone-help"}
                  />
                </div>
                <p id="phone-help" className="text-xs text-[#99a1af]">
                  Already registered? Enter the same number to view or edit your
                  pass.
                </p>
                {authError ? (
                  <p
                    id="phone-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-sm text-[#fca5a5]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {authError}
                  </p>
                ) : null}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={sendingOtp || !otpAvailable}
              >
                {sendingOtp ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                    Sending OTP…
                  </>
                ) : (
                  <>
                    Send OTP
                    <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                  </>
                )}
              </Button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-[#99a1af]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#a78bfa]" aria-hidden="true" />
                Protected by Firebase SMS verification &amp; invisible reCAPTCHA
              </p>
            </motion.form>
          ) : null}

          {/* STEP 2: OTP INPUT */}
          {step === "otp" ? (
            <motion.form
              key="step-otp"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: easeOut }}
              onSubmit={handleVerifyOtp}
              className="space-y-5"
              noValidate
            >
              <div>
                <h2 className="text-lg font-bold text-[#f4f4f7]">
                  Enter verification code
                </h2>
                <p className="mt-1 text-sm text-[#99a1af]">
                  Sent to{" "}
                  <span className="font-mono text-[#f4f4f7]">
                    {formatPhoneDisplay(normalizePhone(phoneDigits) ?? phoneDigits)}
                  </span>
                </p>
              </div>

              <div className="space-y-3">
                <Label htmlFor="otp-0">6-digit SMS OTP</Label>
                <div className="grid grid-cols-6 gap-2 sm:gap-3">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-${idx}`}
                      ref={(el) => {
                        otpInputRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={idx === 0 ? "one-time-code" : "off"}
                      maxLength={6}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      aria-label={`OTP digit ${idx + 1}`}
                      className="min-h-13 w-full rounded-xl border border-white/14 bg-[#07060b] text-center font-mono text-xl font-bold text-[#f4f4f7] transition-colors focus:border-[#00ffdf] focus:outline-none focus:ring-2 focus:ring-[#00ffdf]/25"
                    />
                  ))}
                </div>

                {authError ? (
                  <p
                    role="alert"
                    className="flex items-center gap-1.5 text-sm text-[#fca5a5]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {authError}
                  </p>
                ) : null}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={verifyingOtp || otpDigits.join("").length !== 6}
              >
                {verifyingOtp ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                    Verifying…
                  </>
                ) : (
                  <>
                    Verify &amp; continue
                    <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                  </>
                )}
              </Button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setAuthError(null);
                    setStep("phone");
                  }}
                  className="cursor-pointer text-[#99a1af] transition-colors hover:text-[#f4f4f7]"
                >
                  Change number
                </button>
                <button
                  type="button"
                  disabled={resendCooldown > 0 || sendingOtp}
                  onClick={() => handleSendOtp()}
                  className="inline-flex items-center gap-1.5 cursor-pointer text-[#00ffdf] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  {resendCooldown > 0
                    ? `Resend in ${resendCooldown}s`
                    : "Resend OTP"}
                </button>
              </div>
            </motion.form>
          ) : null}

          {/* STEP 3: REGISTRATION DETAILS (NO EMAIL, NO COLLEGE) */}
          {step === "form" ? (
            <motion.form
              key="step-form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: easeOut }}
              onSubmit={handleSubmitRegistration}
              className="space-y-5"
              noValidate
            >
              {/* Verified phone chip */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#10b981]/30 bg-[#10b981]/8 px-4 py-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BadgeCheck className="h-5 w-5 shrink-0 text-[#34d399]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#34d399]">
                      Verified mobile number
                    </p>
                    <p className="truncate font-mono text-sm font-semibold text-[#f4f4f7]">
                      {verifiedPhone ? formatPhoneDisplay(verifiedPhone) : ""}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="shrink-0 cursor-pointer text-xs text-[#99a1af] transition-colors hover:text-[#f4f4f7]"
                >
                  Switch
                </button>
              </div>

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
                    if (fieldErrors.fullName) {
                      setFieldErrors((p) => ({ ...p, fullName: "" }));
                    }
                  }}
                  onBlur={() => {
                    if (fullName.trim().length < 2) {
                      setFieldErrors((p) => ({
                        ...p,
                        fullName: "Please enter your full name.",
                      }));
                    }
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
                    if (fieldErrors.department) {
                      setFieldErrors((p) => ({ ...p, department: "" }));
                    }
                  }}
                >
                  <SelectTrigger id="department-select" aria-invalid={Boolean(fieldErrors.department)}>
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
                      if (fieldErrors.department) {
                        setFieldErrors((p) => ({ ...p, department: "" }));
                      }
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

              {/* Year + Roll number grid */}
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

              {/* Design Experience segmented pill selector */}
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
                        if (fieldErrors.consentContact) {
                          setFieldErrors((p) => ({ ...p, consentContact: "" }));
                        }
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
                {registration ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="sm:w-auto"
                    onClick={() => setStep("pass")}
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
                      {registration
                        ? "Update registration"
                        : "Complete registration"}
                      <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            </motion.form>
          ) : null}

          {/* STEP 4: CONFIRMED WORKSHOP PASS */}
          {step === "pass" && registration ? (
            <motion.div
              key="step-pass"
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

              {/* Ticket body */}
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
                    setStep("form");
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
