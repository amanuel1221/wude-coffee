import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiEye,
  HiEyeSlash,
  HiArrowRight,
  HiLockClosed,
} from "react-icons/hi2";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.username.trim()) {
      setError("Please enter your username.");
      return;
    }

    if (!form.password) {
      setError("Please enter your password.");
      return;
    }

    setIsLoading(true);

    // Simulated authentication workflow
    setTimeout(() => {
      const demoUsername = "wudeadmin";
      const demoPassword = "wude123";

      if (
        form.username.trim().toLowerCase() === demoUsername &&
        form.password === demoPassword
      ) {
        localStorage.setItem(
          "admin",
          JSON.stringify({
            username: demoUsername,
            isAuthenticated: true,
          })
        );
        navigate("/admin");
      } else {
        setError("Invalid username or password.");
      }

      setIsLoading(false);
    }, 700);
  };

  return (
    <main className="flex min-h-screen bg-coffee-bg">

      {/* ========================================
          LEFT BRAND PANEL (Desktop Only)
      ======================================== */}
      <section className="relative hidden overflow-hidden bg-coffee-dark lg:flex lg:w-[46%] lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        
        {/* Decorative ambient background glows */}
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ethiopian-green/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-copper/20 blur-3xl"
        />

        {/* Brand Header */}
        <div className="relative z-10">
          <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white shadow-lg ring-1 ring-white/10">
            <img
              src="/wuda.webp"
              alt="Wude Coffee Logo"
              width="56"
              height="56"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="mt-5 font-display text-2xl font-semibold tracking-tight text-white">
            WUDE
          </p>

          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.3em] text-copper-dark">
            Admin Panel
          </p>
        </div>

        {/* Main Brand Message */}
        <div className="relative z-10 max-w-lg">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-copper-dark">
            Welcome back
          </p>

          <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight text-white xl:text-6xl">
            Manage Wude
            <span className="block italic text-warm-gold">with care.</span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-7 text-white/80">
            Keep your menu fresh, stay connected with your customers, and understand how people discover Wude Coffee.
          </p>
        </div>

        {/* Panel Footer */}
        <p className="relative z-10 text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">
          Wude Coffee · Bahir Dar, Ethiopia
        </p>
      </section>

      {/* ========================================
          RIGHT LOGIN FORM SECTION
      ======================================== */}
      <section className="flex min-h-screen w-full items-center justify-center px-5 py-10 sm:px-8 lg:w-[54%] lg:px-12 lg:py-16 xl:px-20">
        <div className="w-full max-w-md">

          {/* Mobile Brand Header */}
          <div className="mb-10 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-coffee-dark/10">
                <img
                  src="/wuda.webp"
                  alt="Wude Coffee Logo"
                  width="48"
                  height="48"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="font-display text-xl font-semibold leading-none text-coffee-dark">
                  WUDE
                </p>

                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em] text-copper-dark">
                  Admin Panel
                </p>
              </div>
            </div>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-copper-dark" aria-hidden="true" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-copper-dark">
                Private Access
              </span>
            </div>

            <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-coffee-dark sm:text-5xl">
              Welcome
              <span className="block italic text-copper">back.</span>
            </h2>

            <p className="mt-4 text-sm leading-6 text-coffee-muted">
              Sign in to manage your Wude Coffee dashboard.
            </p>
          </div>

          {/* Alert Message */}
          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Username Input */}
            <div>
              <label
                htmlFor="username"
                className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-coffee-muted"
              >
                Username
              </label>

              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={form.username}
                onChange={handleChange}
                placeholder="Enter your username"
                className="w-full rounded-xl border border-coffee-dark/15 bg-white px-4 py-3.5 text-sm text-coffee-dark outline-none transition-all duration-200 placeholder:text-coffee-muted focus:border-ethiopian-green focus:ring-4 focus:ring-ethiopian-green/10"
              />
            </div>

            {/* Password Input */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-coffee-muted"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-coffee-dark/15 bg-white px-4 py-3.5 pr-12 text-sm text-coffee-dark outline-none transition-all duration-200 placeholder:text-coffee-muted focus:border-ethiopian-green focus:ring-4 focus:ring-ethiopian-green/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  {showPassword ? (
                    <HiEyeSlash aria-hidden="true" className="text-lg" />
                  ) : (
                    <HiEye aria-hidden="true" className="text-lg" />
                  )}
                </button>
              </div>
            </div>

            {/* Security Notice */}
            <div className="flex items-center gap-2">
              <HiLockClosed aria-hidden="true" className="text-sm shrink-0 text-ethiopian-green" />
              <p className="text-[11px] font-medium leading-5 text-coffee-muted">
                This area is private to Wude Coffee administration.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-ethiopian-green px-5 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-coffee-dark hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
            >
              {isLoading ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                  />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign in to Dashboard</span>
                  <HiArrowRight
                    aria-hidden="true"
                    className="text-base transition-transform duration-300 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

       

          {/* Subfooter */}
          <p className="mt-8 text-center text-[10px] font-medium uppercase tracking-[0.15em] text-coffee-muted">
            Wude Coffee Administration · Private Area
          </p>

        </div>
      </section>

    </main>
  );
};

export default AdminLogin;