import { Outlet } from "react-router";
import Navbar from "../components/organisms/Navbar";

/**
 * Layout: AppLayout
 * Wrapper utama dengan Navbar di atas dan <Outlet /> di bawahnya.
 */
export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
