import { Navigate, Outlet, useLocation } from "react-router";
import { useAccount } from "./AccountProvider";

// Client-side guard for private pages: waits for AccountProvider's verified
// user, then sends signed-out visitors to /sign-in.
export function RequireAccount() {
  const { user, loading } = useAccount();
  const location = useLocation();
  if (loading) return null;
  if (!user) return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}
