import { useAuth } from "@/features/auth";
import { AuthenticatedHeader } from "./AuthenticatedHeader";
import { GuestHeader } from "./GuestHeader";

const Header = () => {
  const { status, user, logout } = useAuth();

  if (status === "authenticated") {
    return <AuthenticatedHeader user={user} onLogout={logout} />;
  }

  return <GuestHeader />;
};

export default Header;
