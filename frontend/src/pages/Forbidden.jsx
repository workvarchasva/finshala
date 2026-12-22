import { Link } from "react-router-dom";

export default function Forbidden() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-forest px-6 text-center">
      <p className="text-6xl font-black text-mint">403</p>
      <p className="text-xl font-bold text-white">Access denied</p>
      <p className="max-w-sm text-sm text-white/65">
        Your account does not have permission to view this page.
      </p>
      <Link to="/" className="rounded-full bg-mint px-6 py-3 font-extrabold text-forest">
        Back to Home
      </Link>
    </div>
  );
}
