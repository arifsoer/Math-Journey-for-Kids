import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/auth-context";

export function LoginPage() {
  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);

  const from = location.state?.from?.pathname || "/dashboard";

  const handleGoogleLogin = async () => {
    try {
      setError(null);
      await signInWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setError("Failed to sign in with Google. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <main className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg sm:p-10">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">
          Sign In
        </h1>
        {error && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Continue with Google
        </button>
      </main>
    </div>
  );
}
