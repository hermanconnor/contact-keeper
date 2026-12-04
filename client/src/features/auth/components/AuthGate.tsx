import { Outlet } from "react-router";
import Spinner from "@/components/Spinner";
import { useAuth } from "../hooks/useAuth";

export const AuthGate = () => {
  const { status, retrySessionRestore } = useAuth();

  if (status === "loading") {
    return <Spinner label="Loading…" />;
  }

  if (status === "error") {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
        <div className="max-w-sm text-center">
          <h1 className="text-lg font-semibold text-slate-900">
            Can’t reach the server
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Check your connection, or wait a moment if the server is waking up.
            You are not logged out.
          </p>
          <button
            type="button"
            onClick={retrySessionRestore}
            className="mt-4 cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  return <Outlet />;
};
