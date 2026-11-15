


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      // Step 1: Authenticate the user.
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        throw new Error(
          "Login failed. Please check your email and password."
        );
      }

      // Step 2: Verify administrator privileges.
      const { data, error: verificationError } =
        await supabase.functions.invoke(
          "admin-property-review",
          {
            body: {
              action: "check-admin",
            },
          }
        );

      if (verificationError || !data?.authorized) {
        await supabase.auth.signOut();

        throw new Error(
          "Administrator access could not be verified. Access denied."
        );
      }

      // Step 3: Administrator successfully verified.
      setSuccess(
        "Administrator verified successfully! Redirecting..."
      );

      // Step 4: Navigate to the admin dashboard.
      navigate("/admin/dashboard", { replace: true });

    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F8F5] px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#E8E6DF] bg-white p-7 shadow-sm sm:p-10">

        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#C5A77A]">
            EstateSpace
          </p>

          <h1 className="text-3xl font-semibold text-[#173D35]">
            Admin Login
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Sign in to access the EstateSpace administration area.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label
              htmlFor="admin-email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Email address
            </label>

            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your admin email"
              autoComplete="username"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#173D35] focus:ring-2 focus:ring-[#173D35]/10"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Password
            </label>

            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#173D35] focus:ring-2 focus:ring-[#173D35]/10"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <p className="rounded-lg bg-green-50 p-3 text-sm leading-6 text-green-800">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-[#173D35] px-5 py-3.5 font-semibold text-white transition hover:bg-[#245448] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Verifying access..." : "Sign In"}
          </button>

        </form>

        <p className="mt-8 text-center text-xs text-gray-400">
          EstateSpace Administration
        </p>

      </div>
    </main>
  );
}

export default AdminLogin;
