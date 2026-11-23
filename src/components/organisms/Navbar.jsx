import { Link } from "react-router";
import Button from "../atoms/Button";

/**
 * Organism: Navbar
 * Navigasi utama aplikasi.
 */
export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/products"
          className="text-lg font-bold text-slate-900 hover:text-blue-700 transition-colors"
        >
          🛒 Produk Manager
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-2">
          <Link to="/products">
            <Button variant="ghost" className="text-sm font-medium">
              Produk
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
