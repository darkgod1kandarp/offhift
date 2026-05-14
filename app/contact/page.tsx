"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/* ── Same model photo as login ────────────────────────────────────────────── */
const MODEL_IMG = "/images/model.jpg";

/* ── Design tokens ────────────────────────────────────────────────────────── */
const serif = { fontFamily: "Georgia, 'Times New Roman', serif" } as const;

const btn =
  "w-full bg-white text-black rounded-full h-[46px] flex items-center justify-center " +
  "text-[17px] font-normal select-none hover:bg-gray-100 active:scale-[0.98] transition-all";

const inp =
  "w-full border border-white bg-transparent text-white text-[15px] " +
  "rounded-[6px] h-[46px] px-4 outline-none placeholder-white/30 " +
  "focus:border-white/60 transition-colors";

function Logo() {
  return <img src="/logo.png" alt="Off Shift" className="w-[72px] h-[72px] object-contain" />;
}

export default function ContactPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "", lastName: "",
    email: "", password: "", confirmPassword: "",
    birthDate: "",
    gender: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    setSent(true);
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="text-center">
          <Logo />
          <h1 className="text-white text-3xl mt-6 mb-3" style={serif}>Message Sent!</h1>
          <p className="text-white/60 mb-6">We'll get back to you within 24 hours.</p>
          <button
            onClick={() => setSent(false)}
            className={btn}
            style={{ width: 200, margin: "0 auto" }}
          >
            Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen lg:h-screen flex flex-col lg:flex-row overflow-hidden bg-black">

      {/* ── LEFT panel ── */}
      <div className="w-full lg:w-1/2 flex-shrink-0 bg-black flex flex-col min-h-screen lg:h-screen overflow-y-auto">
        <div className="flex flex-col flex-1 justify-center w-full px-8 sm:px-14 lg:px-[7.7vw] py-10">

          {/* Logo + heading */}
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <h1
            className="text-white leading-[1.2] mb-1 text-center"
            style={{ ...serif, fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 400 }}
          >
            Contact Us
          </h1>
          <p
            className="text-white text-center mb-6"
            style={{ ...serif, fontSize: "clamp(11px, 1vw, 14px)", fontStyle: "italic" }}
          >
            Timelessly chic and enduringly fashionable.
          </p>

          {/* Sign in / Log in */}
          <div className="flex gap-4 mb-5">
            <Link href="/login" className={btn + " flex-1 justify-center"}>
              Sign in
            </Link>
            <Link href="/login" className={btn + " flex-1 justify-center"}>
              Log in
            </Link>
          </div>

          {/* Form */}
          <div className="flex gap-3 mb-3">
            <input
              className={inp}
              placeholder="First Name"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            />
            <input
              className={inp}
              placeholder="Last Name"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            />
          </div>
          <input
            className={inp + " mb-3"}
            placeholder="Email ID"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className={inp + " mb-3"}
            placeholder="Choose Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <input
            className={inp + " mb-3"}
            placeholder="Confirm Password"
            type="password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
          />
          <input
            className={inp + " mb-4"}
            placeholder="Please Enter your Birth Date"
            type="text"
            value={form.birthDate}
            onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
          />

          {/* Gender */}
          <p className="text-white text-[15px] mb-3" style={serif}>Gender</p>
          <div className="flex gap-8 mb-6">
            {["Male", "Female", "Other"].map((g) => (
              <button
                key={g}
                onClick={() => setForm({ ...form, gender: g })}
                className="flex items-center gap-2"
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0
                    ${form.gender === g ? "border-white" : "border-white/40"}`}
                >
                  {form.gender === g && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                </div>
                <span className="text-white text-[14px]" style={serif}>{g}</span>
              </button>
            ))}
          </div>

          <button className={btn} onClick={handleSubmit}>
            Register
          </button>
        </div>
      </div>

      {/* ── RIGHT panel (desktop only) ── */}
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
