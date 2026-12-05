import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth";

interface LocationState {
  from?: {
    pathname?: string;
    search?: string;
    hash?: string;
  };
}

function getReturnTo(state: unknown): string {
  if (!state || typeof state !== "object") {
    return "/contacts";
  }

  const from = (state as LocationState).from;

  if (!from?.pathname || typeof from.pathname !== "string") {
    return "/contacts";
  }

  if (!from.pathname.startsWith("/") || from.pathname.startsWith("//")) {
    return "/contacts";
  }

  const search = typeof from.search === "string" ? from.search : "";
  const hash = typeof from.hash === "string" ? from.hash : "";

  return `${from.pathname}${search}${hash}`;
}

export const PublicOnlyRoute = () => {
  const location = useLocation();
  const { status } = useAuth();

  if (status === "loading") return null;

  if (status === "authenticated") {
    return <Navigate to={getReturnTo(location.state)} replace />;
  }

  return <Outlet />;
};
