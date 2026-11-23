import { Link } from "react-router";
import Button from "../components/atoms/Button";

/**
 * Page: NotFoundPage (*)
 * Halaman 404 — ditampilkan saat rute tidak ditemukan.
 */
export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="text-8xl font-extrabold text-blue-100 select-none mb-2">
        404
      </div>
      <h1 className="text-2xl font-bold text-slate-800 mb-2">
        Halaman Tidak Ditemukan
      </h1>
      <p className="text-sm text-slate-500 max-w-sm mb-8">
        Halaman yang kamu cari tidak ada atau telah dipindahkan. Periksa kembali
        URL yang kamu masukkan.
      </p>
      <Link to="/products">
        <Button variant="primary">← Kembali ke Daftar Produk</Button>
      </Link>
    </div>
  );
}
