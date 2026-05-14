"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/lib/store";

/* ── Model photo — two male models on gray background ─────────────────────── */
const MODEL_IMG = "/images/model.jpg";

function Logo() {
  return <img src="/logo.png" alt="Off Shift" className="w-[80px] h-[80px] object-contain" />;
}

/* ── Design tokens ────────────────────────────────────────────────────────── */
const serif = { fontFamily: "Georgia, 'Times New Roman', serif" } as const;

// All action buttons — identical styling: solid white pill, 46px tall, 17px text
const btn =
  "w-full bg-white text-black rounded-full h-[46px] flex items-center justify-center " +
  "text-[17px] font-normal select-none hover:bg-gray-100 active:scale-[0.98] transition-all";

// Input field — white border, slightly rounded corners (matches Figma)
const inp =
  "w-full border border-white bg-transparent text-white text-[15px] " +
  "rounded-[6px] h-[46px] px-4 outline-none placeholder-white/25 " +
  "focus:border-white/60 transition-colors";

/* ── Split-screen layout ───────────────────────────────────────────────────── *
 * Desktop (lg+): black left panel 50% | model photo right panel 50%           *
 * Mobile (< lg): full-width black panel, image hidden (no squishing)          *
 * ─────────────────────────────────────────────────────────────────────────── */
function Layout({
  children,
  showBranding = true,
  scroll = false,
}: {
  children: React.ReactNode;
  showBranding?: boolean;
  scroll?: boolean;
}) {
  return (
    <div className="min-h-screen lg:h-screen flex flex-col lg:flex-row overflow-hidden bg-black">

      {/* ── LEFT / TOP PANEL ────────────────────────────────────────────────
          Mobile  : full width, scrollable, content vertically centered
          Desktop : exactly 50% width, vertically centered content
      ──────────────────────────────────────────────────────────────────── */}
      <div
        className="w-full lg:w-1/2 flex-shrink-0 bg-black flex flex-col min-h-screen lg:h-screen overflow-y-auto"
      >
        <div
          className="flex flex-col flex-1 justify-center w-full px-8 sm:px-14 lg:px-[7.7vw] py-10"
        >
          {showBranding && (
            <>
              {/* Logo — perfectly centered */}
              <div className="flex justify-center mb-6">
                <Logo />
              </div>

              {/* Heading — centered, "You're Welcome!" */}
              <h1
                className="text-white leading-[1.2] mb-1 text-center"
                style={{ ...serif, fontSize: "clamp(28px, 4vw, 56px)", fontWeight: 400 }}
              >
                You're Welcome!
              </h1>

              {/* Tagline */}
              <p
                className="text-white text-center mb-5"
                style={{ ...serif, fontSize: "clamp(11px, 1vw, 14px)", fontStyle: "italic" }}
              >
                Timelessly chic and enduringly fashionable.
              </p>
            </>
          )}

          {children}
        </div>
      </div>

      {/* ── RIGHT PANEL (desktop only) ──────────────────────────────────────
          Hidden on mobile — no squishing the content.
          overflow-hidden clips any price-tag overlay from the Figma asset.
      ──────────────────────────────────────────────────────────────────── */}
      <div className="hidden lg:block flex-1 relative overflow-hidden">
        <img
          src={MODEL_IMG}
          alt="Off Shift fashion"
          className="absolute top-0 left-0 w-full object-cover object-top"
          style={{ height: "calc(100% + 120px)" }}
        />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════ */

type Step = "splash" | "entry" | "login" | "otp" | "register";

export default function LoginPage() {
  const router    = useRouter();
  const { login } = useAuthStore();

  const [step,    setStep]    = useState<Step>("splash");
  const [contact, setContact] = useState("");
  const [otp,     setOtp]     = useState(["", "", "", "", "", ""]);
  const [details, setDetails] = useState({
    firstName: "", middleName: "", lastName: "",
    mm: "", dd: "", yy: "", gender: "",
  });

  function doLogin(name: string) {
    login(name, contact, contact);
    router.push("/account");
  }

  /* ── Splash (Desktop 9) ─────────────────────────────────────────────────
     FIXED: "Sign in" → "Sign In" | "Log in" → "Register"
     FIXED: "Continue to Shoping" → "Continue to Shopping"
  ──────────────────────────────────────────────────────────────────────── */
  if (step === "splash") return (
    <Layout>
      {/* Sign in + Log in — matching Figma Desktop-9 */}
      <div className="flex gap-4 mb-4">
        <button className={btn} onClick={() => setStep("login")}>
          Sign in
        </button>
        <button className={btn} onClick={() => setStep("login")}>
          Log in
        </button>
      </div>
      <button className={btn} onClick={() => router.push("/")}>
        Continue to Shopping
      </button>
    </Layout>
  );

  /* ── Sign in or create account (Desktop 12) ─────────────────────────── */
  if (step === "entry") return (
    <Layout>
      <h2
        className="text-white text-center mb-4"
        style={{ ...serif, fontSize: "clamp(16px, 2vw, 28px)", fontWeight: 400 }}
      >
        Sign in or create account
      </h2>

      <p className="text-white text-[14px] mb-2" style={serif}>
        Enter mobile number or email
      </p>
      <input
        className={inp}
        placeholder="Mobile number or email"
        value={contact}
        onChange={e => setContact(e.target.value)}
      />
      <div className="h-3" />
      <button className={btn} onClick={() => contact.trim() ? setStep("login") : null}>
        Continue
      </button>
      <div className="h-3" />
      <button className={btn} onClick={() => setStep("login")}>
        Existing User Login
      </button>
      <p className="text-white/40 text-xs mt-5 text-center leading-relaxed">
        By continuing, you agree to Off Shift{" "}
        <Link href="/terms" className="underline text-white/60 hover:text-white">
          Conditions of Use
        </Link>{" "}and{" "}
        <Link href="/privacy" className="underline text-white/60 hover:text-white">
          Privacy Notice
        </Link>.
      </p>
    </Layout>
  );

  /* ── Login / Request OTP (Desktop 10) ──────────────────────────────────  */
  if (step === "login") return (
    <Layout>
      <h2
        className="text-white mb-3 text-center"
        style={{ ...serif, fontSize: "clamp(20px, 2.2vw, 32px)", fontWeight: 400 }}
      >
        Login
      </h2>

      <p className="text-white text-[14px] mb-2 text-center" style={serif}>
        Enter mobile number or email
      </p>
      <input
        className={inp}
        placeholder="Mobile number or email"
        value={contact}
        onChange={e => setContact(e.target.value)}
      />
      <div className="h-3" />
      <button className={btn} onClick={() => contact.trim() ? setStep("otp") : null}>
        Request OTP
      </button>
      <div className="h-3" />
      <button className={btn} onClick={() => setStep("register")}>
        New to Off Shift? Create an account
      </button>
      <p className="text-white/40 text-xs mt-5 text-center leading-relaxed">
        By continuing, you agree to Off Shift{" "}
        <Link href="/terms" className="underline text-white/60 hover:text-white">
          Conditions of Use
        </Link>{" "}and{" "}
        <Link href="/privacy" className="underline text-white/60 hover:text-white">
          Privacy Notice
        </Link>.
      </p>
    </Layout>
  );

  /* ── OTP Verification ───────────────────────────────────────────────────  */
  if (step === "otp") return (
    <Layout>
      <h2
        className="text-white mb-2"
        style={{ ...serif, fontSize: "clamp(20px, 2.2vw, 32px)", fontWeight: 400 }}
      >
        Verify OTP
      </h2>
      <p className="text-white/60 text-sm mb-6">
        OTP sent to <span className="text-white font-medium">{contact}</span>
      </p>

      {/* 6 digit boxes — equal size, consistent border */}
      <div className="flex gap-2 mb-6">
        {otp.map((v, i) => (
          <input
            key={i}
            id={`otp-${i}`}
            maxLength={1}
            value={v}
            onChange={e => {
              const n = [...otp];
              n[i] = e.target.value.replace(/\D/, "");
              setOtp(n);
              if (e.target.value && i < 5)
                (document.getElementById(`otp-${i + 1}`) as HTMLInputElement)?.focus();
            }}
            onKeyDown={e => {
              if (e.key === "Backspace" && !v && i > 0)
                (document.getElementById(`otp-${i - 1}`) as HTMLInputElement)?.focus();
            }}
            className="flex-1 aspect-square text-center border border-white bg-transparent rounded-[6px] text-white text-xl outline-none focus:border-white/60 transition-colors"
          />
        ))}
      </div>

      <button className={btn} onClick={() => doLogin("Off Shift User")}>
        Verify &amp; Sign In
      </button>
      <button
        className="mt-4 text-white/40 text-sm text-center w-full hover:text-white/70 transition-colors"
        onClick={() => setStep("login")}
      >
        ← Back
      </button>
      <button className="mt-2 text-white/40 text-sm text-center w-full hover:text-white/70 transition-colors">
        Resend OTP
      </button>
    </Layout>
  );

  /* ── Personal Details (Desktop 11) ─────────────────────────────────────
     No logo / "You're Welcome!" header — starts directly with heading
  ──────────────────────────────────────────────────────────────────────── */
  if (step === "register") return (
    <Layout showBranding={false} scroll={true}>

      <h1
        className="text-white leading-[1.2] mb-3 text-center"
        style={{ ...serif, fontSize: "clamp(32px, 4.5vw, 64px)", fontWeight: 400 }}
      >
        Personal Details
      </h1>

      {/* Full name */}
      <p className="text-white text-center text-[18px] mb-3" style={serif}>
        Enter your full name
      </p>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {(["First Name", "Middle Name", "Last Name"] as const).map((label, idx) => {
          const keys = ["firstName", "middleName", "lastName"] as const;
          const k = keys[idx];
          return (
            <div key={k}>
              <p className="text-white text-[13px] mb-1">{label}</p>
              <input
                className={inp}
                value={details[k]}
                onChange={e => setDetails({ ...details, [k]: e.target.value })}
              />
            </div>
          );
        })}
      </div>

      {/* DOB */}
      <p className="text-white text-[18px] mb-2 text-center" style={serif}>DOB</p>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {([
          { l: "MM", k: "mm", max: 2 },
          { l: "DD", k: "dd", max: 2 },
          { l: "YY", k: "yy", max: 4 },
        ] as const).map(f => (
          <div key={f.k}>
            <p className="text-white text-[13px] tracking-widest mb-1">{f.l}</p>
            <input
              className={inp}
              maxLength={f.max}
              value={details[f.k as keyof typeof details]}
              onChange={e => setDetails({ ...details, [f.k]: e.target.value })}
            />
          </div>
        ))}
      </div>

      {/* Gender */}
      <p className="text-white text-[18px] mb-3 text-center" style={serif}>Gender</p>
      <div className="flex gap-8 mb-7 justify-center">
        {["Male", "Female", "Other"].map(g => (
          <button
            key={g}
            onClick={() => setDetails({ ...details, gender: g })}
            className="flex items-center gap-2"
          >
            {/* Perfectly round radio circle */}
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0
                ${details.gender === g ? "border-white" : "border-white/40"}`}
            >
              {details.gender === g && (
                <div className="w-2.5 h-2.5 bg-white rounded-full" />
              )}
            </div>
            <span className="text-white text-[14px]" style={serif}>{g}</span>
          </button>
        ))}
      </div>

      <button
        className={btn}
        onClick={() => {
          const name =
            [details.firstName, details.middleName, details.lastName]
              .filter(Boolean).join(" ") || "New User";
          doLogin(name);
        }}
      >
        Continue
      </button>
      <button
        className="mt-4 text-white/40 text-sm text-center w-full hover:text-white/70 transition-colors"
        onClick={() => setStep("splash")}
      >
        ← Back
      </button>
    </Layout>
  );

  return null;
}
