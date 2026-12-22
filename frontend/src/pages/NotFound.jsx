import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-forest px-6 text-center">
      <p className="text-6xl font-black text-mint">404</p>
      <p className="text-xl font-bold text-white">Page not found</p>
      <p className="max-w-sm text-sm text-white/65">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="rounded-full bg-mint px-6 py-3 font-extrabold text-forest">
        Back to Home
      </Link>
    </div>
  );
}
