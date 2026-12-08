
import { useState } from "react";
import {
  Shield,
  ShieldAlert,
  ShieldX,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [status, setStatus] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError(false);
    setStatus(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim()) || password.length < 8) {
      setError(true);
      return;
    }

    setLoading(true);

    try {
      if (onLogin) {
        await onLogin({
          email: email.trim(),
          password,
          remember,
        });
      } else {
        // Demo mode: no backend authentication connected yet
        await new Promise((resolve) => setTimeout(resolve, 900));
        setStatus(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#F3EEE3] text-[#111111]">

      {/* LEFT SECTION */}
      <section className="px-6 md:px-10 lg:px-12 py-8 flex flex-col justify-between gap-12">

        {/* Brand Header */}
        <div className="flex items-center justify-between gap-4">
          <a
            href="/"
            className="flex items-center gap-2 hover:text-[#AA3700] transition"
          >
            <span className="w-9 h-9 rounded bg-[#111111] text-[#F3EEE3] flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                <path d="M8 7h8" />
                <path d="M8 11h5" />
              </svg>
            </span>

            <span className="font-display text-xl font-bold">
              SmartLib
            </span>
          </a>

          <span className="inline-flex items-center gap-2 font-mono text-xs px-3 py-2 rounded bg-[#111111] text-[#F3EEE3]">
            <Shield size={14} />
            SUPER ADMIN
          </span>
        </div>

        {/* Heading and Illustration */}
        <div className="flex flex-col gap-6 max-w-xl mx-auto lg:mx-0">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#AA3700]">
              SYSTEM GOVERNANCE &amp; SECURITY
            </span>

            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Control Your Library.{" "}
              <span className="text-[#D9541E]">
                Empower Knowledge.
              </span>
            </h1>

            <p className="text-base leading-7 text-[#49473F]">
              A centralized workspace to manage your library ecosystem
              with confidence.
            </p>
          </div>

          <div className="rounded-xl border border-[#CAC6BC] bg-[#F5F0E5] p-2">
            <div
              role="img"
              aria-label="Library administrator dashboard preview with books, members, loans, and weekly activity"
              className="w-full h-64 md:h-80 rounded-lg bg-[#E9E4D9] p-3 md:p-4 overflow-hidden"
            >
              <div className="flex h-full gap-3">
                <aside className="w-10 md:w-36 shrink-0 rounded-md bg-[#111111] text-[#F3EEE3] p-2 md:p-3 flex flex-col gap-4">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <span className="w-6 h-6 rounded bg-[#D9541E] flex items-center justify-center shrink-0">
                      <Shield size={14} />
                    </span>
                    <span className="hidden md:block font-mono text-[10px] font-bold tracking-wider">
                      SMARTLIB
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 font-mono text-[9px]">
                    <span className="rounded bg-[#D9541E] px-2 py-2 text-[#111111] text-center md:text-left">
                      <span className="hidden md:inline">Overview</span>
                      <span className="md:hidden">O</span>
                    </span>
                    <span className="px-2 py-1 text-center md:text-left">
                      <span className="hidden md:inline">Books</span>
                      <span className="md:hidden">B</span>
                    </span>
                    <span className="px-2 py-1 text-center md:text-left">
                      <span className="hidden md:inline">Members</span>
                      <span className="md:hidden">M</span>
                    </span>
                    <span className="px-2 py-1 text-center md:text-left">
                      <span className="hidden md:inline">Loans</span>
                      <span className="md:hidden">L</span>
                    </span>
                  </div>
                </aside>

                <div className="min-w-0 flex-1 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-widest text-[#7A776E]">
                        Admin workspace
                      </p>
                      <h2 className="font-display text-sm md:text-lg font-bold">
                        Library Overview
                      </h2>
                    </div>
                    <span className="rounded-full bg-[#111111] px-2 py-1 font-mono text-[8px] text-[#F3EEE3]">
                      ADMIN
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-md bg-white p-2">
                      <p className="font-mono text-[7px] md:text-[9px] uppercase text-[#7A776E]">
                        Books
                      </p>
                      <p className="font-display text-sm md:text-lg font-bold">2,480</p>
                    </div>
                    <div className="rounded-md bg-white p-2">
                      <p className="font-mono text-[7px] md:text-[9px] uppercase text-[#7A776E]">
                        Members
                      </p>
                      <p className="font-display text-sm md:text-lg font-bold">1,260</p>
                    </div>
                    <div className="rounded-md bg-white p-2">
                      <p className="font-mono text-[7px] md:text-[9px] uppercase text-[#7A776E]">
                        Active Loans
                      </p>
                      <p className="font-display text-sm md:text-lg font-bold">186</p>
                    </div>
                  </div>

                  <div className="flex-1 min-h-0 rounded-md bg-white p-3 flex flex-col">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold">Weekly activity</span>
                      <span className="font-mono text-[8px] text-[#7A776E]">LOANS</span>
                    </div>
                    <div className="flex flex-1 items-end justify-around gap-2 pt-2">
                      {[
                        ["M", "40%"],
                        ["T", "65%"],
                        ["W", "50%"],
                        ["T", "85%"],
                        ["F", "70%"],
                        ["S", "45%"],
                      ].map(([day, height], index) => (
                        <div key={`${day}-${index}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                          <span
                            className="w-full max-w-5 rounded-t-sm bg-[#D9541E]"
                            style={{ height }}
                          />
                          <span className="font-mono text-[7px] text-[#7A776E]">
                            {day}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2 pt-3 border-t border-[#CAC6BC] flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] md:text-xs">
                <span className="w-2 h-2 rounded-full bg-[#D9541E]" />
                RBAC &amp; AUDIT LOGGING ACTIVE
              </span>

              <span className="font-mono text-xs text-[#49473F]">
                ENTERPRISE
              </span>
            </div>
          </div>
        </div>

        {/* Security Footer */}
        <div className="hidden lg:flex items-center justify-between pt-5 border-t border-[#CAC6BC] gap-3">
          <span className="flex items-center gap-2 text-sm text-[#49473F]">
            <Lock size={14} className="text-[#111111]" />
            Encrypted session · Two-factor verification enforced
          </span>

          <span className="font-mono text-xs text-[#AA3700]">
            SECURITY STATES →
          </span>
        </div>
      </section>

      {/* RIGHT SECTION */}
      <section className="bg-[#F5F0E5] lg:border-l border-[#CAC6BC] px-6 md:px-10 lg:px-12 py-12 flex items-center justify-center">
        <div className="w-full max-w-md flex flex-col gap-8">

          {/* Login Heading */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#AA3700]">
                <ShieldAlert size={14} />
                AUTHORIZED PERSONNEL ONLY
              </span>

              <span className="w-6 h-px bg-[#7A776E]" />
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              Admin Portal
            </h2>

            <p className="text-base leading-7 text-[#49473F]">
              Sign in to access your SmartLib administration dashboard.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="rounded border border-[#AA3700] bg-[#FFEDE8] p-4 flex items-start gap-3"
            >
              <ShieldX size={18} className="text-[#AA3700] shrink-0 mt-0.5" />

              <p className="text-sm">
                <strong>Authentication failed.</strong> Enter a valid
                administrator email and password (min. 8 characters).
              </p>
            </div>
          )}

          {/* Success Message */}
          {status && (
            <div
              role="status"
              className="rounded border border-[#D9541E] bg-[#FFEDE8] p-4 text-sm"
            >
              Credentials verified. Proceeding to Two-Factor Authentication...
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="admin-email"
                className="font-mono text-xs uppercase text-[#49473F]"
              >
                Administrator Email Address
              </label>

              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(false);
                  setStatus(false);
                }}
                placeholder="admin@university.edu"
                className="w-full border-0 border-b border-[#7A776E] bg-transparent px-0 py-3 text-lg placeholder:text-[#7A776E] focus:border-[#D9541E] focus:outline-none focus:ring-0"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="admin-password"
                  className="font-mono text-xs uppercase text-[#49473F]"
                >
                  Password
                </label>

                <a
                  href="#forgot-password"
                  className="text-sm font-semibold text-[#AA3700] hover:underline"
                >
                  Forgot Password?
                </a>
              </div>

              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                    setStatus(false);
                  }}
                  placeholder="Enter your password"
                  className="w-full border-0 border-b border-[#7A776E] bg-transparent pl-0 pr-10 py-3 text-lg placeholder:text-[#7A776E] focus:border-[#D9541E] focus:outline-none focus:ring-0"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 px-2 flex items-center text-[#49473F] hover:text-[#111111]"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <label className="inline-flex items-center gap-2 cursor-pointer w-fit">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded-sm border-[#7A776E] text-[#D9541E] focus:ring-[#D9541E] bg-transparent"
              />

              <span className="text-sm text-[#49473F]">
                Remember Me
              </span>
            </label>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-between px-6 py-4 rounded bg-[#D9541E] text-[#111111] hover:bg-[#AA3700] hover:text-[#F3EEE3] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:opacity-75 disabled:cursor-not-allowed"
            >
              <span className="inline-flex items-center gap-3">
                {loading ? (
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Lock size={17} />
                )}

                <span className="font-semibold text-base">
                  {loading ? "Authenticating..." : "Secure Login"}
                </span>
              </span>

              <ArrowRight size={18} />
            </button>
          </form>

          {/* Bottom Links */}
          <div className="pt-5 border-t border-[#CAC6BC] flex flex-col gap-3">
            <p className="text-sm text-[#49473F]">
              New Administrator?{" "}
              <a
                href="/admin-register"
                className="font-semibold text-[#AA3700] hover:underline"
              >
                Request Access
              </a>
            </p>

            <p className="text-sm text-[#49473F]">
              Other portals:{" "}
              <a
                href="/login"
                className="font-semibold text-[#111111] hover:underline"
              >
                Student
              </a>

              <span className="mx-2">·</span>

              <button
                type="button"
                onClick={(event) => event.preventDefault()}
                className="font-semibold text-[#111111]"
              >
                Librarian
              </button>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
