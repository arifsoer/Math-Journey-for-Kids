import { useNavigate } from "react-router";
import { useAuth } from "../context/auth-context";

export function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
        <div>
          <p className="text-lg font-semibold text-slate-900">
            Welcome, {user?.displayName}
          </p>
          <p className="text-sm text-slate-500">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          Sign Out
        </button>
      </header>
      <main className="min-h-[calc(100vh-81px)] flex justify-center items-center">
        <div className="p-6">
          <button
            type="button"
            onClick={() => navigate("/simulate-test")}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Test Simulate
          </button>
        </div>
      </main>
    </div>
  );
}
