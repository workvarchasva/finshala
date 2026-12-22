import { Navigate, useLocation } from "react-router-dom";
import useAuth from "@/context/useAuth";
import Forbidden from "@/pages/Forbidden";

export default function RequireAuth({ children, roles }) {
  const { user, ready } = useAuth();
  const location = useLocation();

  if (!ready) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <span className="sr-only">Checking your sign-in</span>
        <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-mint" />
      </div>
    );
  }

  if (!user) {
    const next = `${location.pathname}${location.search}`;
    return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Forbidden />;
  }

  return children;
}
