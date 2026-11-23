import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { getProductById } from "../services/productService";
import { formatRupiah } from "../utils/formatRupiah";
import Button from "../components/atoms/Button";

/**
 * Page: ProductDetailPage (/products/:id)
 * Menampilkan detail lengkap sebuah produk berdasarkan ID dari URL.
 */
export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    getProductById(id)
      .then((data) => {
        if (!data) {
          setError("not_found");
        } else {
          setProduct(data);
        }
      })
      .catch(() => {
        setError("error");
      })
      .finally(() => setLoading(false));
  }, [id]);

  /* ── Loading state ── */
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-400">
        <div className="text-4xl mb-4">⏳</div>
        <p className="text-sm">Memuat detail produk...</p>
      </div>
    );
  }

  /* ── Not found ── */
  if (error === "not_found" || !product) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Produk Tidak Ditemukan
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          Produk dengan ID <span className="font-semibold text-slate-700">{id}</span>{" "}
          tidak ada atau telah dihapus.
        </p>
        <Link to="/products">
          <Button variant="primary">← Kembali ke Daftar Produk</Button>
        </Link>
      </div>
    );
  }

  /* ── Error lainnya ── */
  if (error === "error") {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="text-6xl mb-4">⚠️</div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Terjadi Kesalahan
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          Gagal mengambil data produk. Coba lagi nanti.
        </p>
        <Link to="/products">
          <Button variant="primary">← Kembali ke Daftar Produk</Button>
        </Link>
      </div>
    );
  }

  /* ── Detail produk ── */
  return (
    <div>
      {/* Back link */}
      <Link
        to="/products"
        className="inline-flex items-center gap-1 text-sm text-blue-700 hover:underline mb-6"
      >
        ← Kembali ke Daftar Produk
      </Link>

      {/* Card detail */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm max-w-lg">
        <span className="inline-block text-xs font-medium text-slate-400 bg-slate-100 rounded-full px-3 py-0.5 mb-4">
          ID: {product.id}
        </span>

        <h1 className="text-3xl font-extrabold text-slate-900 mb-3">
          {product.name}
        </h1>

        <p className="text-2xl font-bold text-blue-700 mb-6">
          {formatRupiah(product.price)}
        </p>

        {/* Info rows — tampilkan field tambahan jika ada */}
        <dl className="divide-y divide-slate-100">
          {product.description && (
            <div className="py-3">
              <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                Deskripsi
              </dt>
              <dd className="text-sm text-slate-700">{product.description}</dd>
            </div>
          )}
          {product.category && (
            <div className="py-3">
              <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                Kategori
              </dt>
              <dd className="text-sm text-slate-700">{product.category}</dd>
            </div>
          )}
          {product.stock !== undefined && (
            <div className="py-3">
              <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                Stok
              </dt>
              <dd className="text-sm text-slate-700">{product.stock}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6">
          <Link to="/products">
            <Button variant="outline" className="w-full">
              ← Kembali ke Daftar Produk
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
