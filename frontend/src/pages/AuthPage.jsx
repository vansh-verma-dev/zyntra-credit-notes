import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { FiFileText, FiUser, FiMail, FiArrowLeft, FiArrowRight, FiLock } from "react-icons/fi";
import { sendOtp, verifyOtp } from "../api/authApi.js";

const label = "mb-1.5 block text-sm font-medium text-slate-700";
const box =
  "flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100";
const input = "w-full bg-transparent py-3.5 text-base outline-none placeholder:text-slate-400";

export default function AuthPage({ mode }) {
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const { name, identifier, otp } = Object.fromEntries(new FormData(e.currentTarget));
    setError("");
    setLoading(true);

    try {
      if (!otpSent) {
        await sendOtp({ name, identifier });
        setOtpSent(true);
      } else {
        const { data } = await verifyOtp({ identifier, otp });
        localStorage.setItem("token", data.token);
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    setOtpSent(false);
    setError("");
  };

  const title = otpSent ? "Verify OTP" : isSignup ? "Create account" : "Welcome back";
  const subtitle = otpSent
    ? "Enter the 6-digit code we sent you"
    : isSignup
      ? "Start making credit and debit notes"
      : "Log in to continue";

  return (
    <div className="flex min-h-dvh flex-col bg-blue-600 sm:items-center sm:justify-center sm:bg-slate-100 sm:p-6">
      <div className="flex flex-1 flex-col sm:w-full sm:max-w-md sm:flex-none sm:overflow-hidden sm:rounded-3xl sm:shadow-xl">
        {/* header */}
        <div className="bg-blue-600 px-6 pt-10 pb-8 text-white sm:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
              <FiFileText size={20} />
            </div>
            <span className="text-lg font-semibold">Zyntra</span>
          </div>
          <h1 className="mt-8 text-3xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-blue-100">{subtitle}</p>
        </div>

        {/* form */}
        <div className="flex-1 rounded-t-3xl bg-white px-6 py-8 sm:rounded-none sm:px-8">
          <form onSubmit={submit} className="space-y-4">
            {/* kept hidden on OTP step so the values are still submitted */}
            <div className={otpSent ? "hidden" : "space-y-4"}>
              {isSignup && (
                <label className="block">
                  <span className={label}>Full name</span>
                  <div className={box}>
                    <FiUser className="text-slate-400" />
                    <input className={input} name="name" placeholder="Enter your name" autoComplete="name" minLength={2} required />
                  </div>
                </label>
              )}
              <label className="block">
                <span className={label}>Mobile number or email</span>
                <div className={box}>
                  <FiMail className="text-slate-400" />
                  <input className={input} name="identifier" placeholder="9876543210 or you@mail.com" required />
                </div>
              </label>
            </div>

            {otpSent && (
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 text-center text-2xl font-semibold tracking-[0.6em] outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                name="otp"
                placeholder="••••••"
                aria-label="OTP"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="\d{6}"
                maxLength={6}
                required
                autoFocus
              />
            )}

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] disabled:opacity-60"
            >
              {loading ? "Please wait..." : otpSent ? "Verify & continue" : "Send OTP"} <FiArrowRight />
            </button>
          </form>

          {otpSent ? (
            <button type="button" onClick={goBack} className="mt-5 flex w-full items-center justify-center gap-2 text-sm text-slate-500">
              <FiArrowLeft /> Change number or email
            </button>
          ) : (
            <p className="mt-6 text-center text-sm text-slate-500">
              {isSignup ? "Already have an account? " : "New to Zyntra? "}
              <Link to={isSignup ? "/login" : "/signup"} className="font-semibold text-blue-600">
                {isSignup ? "Log in" : "Sign up"}
              </Link>
            </p>
          )}

          <p className="mt-8 flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <FiLock /> Secure login with OTP
          </p>
        </div>
      </div>
    </div>
  );
}