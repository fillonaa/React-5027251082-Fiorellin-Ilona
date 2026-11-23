import { useMemo, useState, useEffect, useCallback } from "react";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";
import ProductGrid from "../components/organisms/ProductGrid";
import ProductForm from "../components/organisms/ProductForm";
import Button from "../components/atoms/Button";

/**
 * Page: ProductsPage (/products)
 * Halaman utama: list produk + CRUD lengkap via backend API.
 */
export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  const [formModal, setFormModal] = useState({
    isOpen: false,
    mode: "add",
    product: null,
  });
  const [formLoading, setFormLoading] = useState(false);

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    product: null,
  });
  const [deleteLoading, setDeleteLoading] = useState(false);

  /* ── Fetch produk ── */
  const fetchProducts = useCallback(async () => {
    setLoadingList(true);
    setError("");
    try {
      const data = await getAllProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || "Gagal memuat produk.");
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  /* ── Filter ── */
  const filteredProducts = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    if (!keyword) return products;
    return products.filter((p) =>
      p.name.toLowerCase().includes(keyword)
    );
  }, [products, searchQuery]);

  /* ── Form modal handlers ── */
  const handleOpenAdd = () =>
    setFormModal({ isOpen: true, mode: "add", product: null });

  const handleOpenEdit = (product) =>
    setFormModal({ isOpen: true, mode: "edit", product });

  const handleCloseForm = () =>
    setFormModal((prev) => ({ ...prev, isOpen: false }));

  const handleSaveProduct = async ({ id, name, price }) => {
    setFormLoading(true);
    try {
      if (formModal.mode === "add") {
        await createProduct({ name, price });
      } else {
        await updateProduct(id, { name, price });
      }
      handleCloseForm();
      fetchProducts();
    } catch (err) {
      alert(err.message);
    } finally {
      setFormLoading(false);
    }
  };

  /* ── Delete modal handlers ── */
  const handleOpenDelete = (product) =>
    setDeleteModal({ isOpen: true, product });

  const handleCloseDelete = () =>
    setDeleteModal({ isOpen: false, product: null });

  const handleConfirmDelete = async () => {
    if (!deleteModal.product) return;
    setDeleteLoading(true);
    try {
      await deleteProduct(deleteModal.product.id);
      handleCloseDelete();
      fetchProducts();
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <>
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Produk</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Kelola daftar produk dan harga dalam satu tempat.
          </p>
        </div>
        <Button variant="primary" onClick={handleOpenAdd}>
          + Tambah Produk
        </Button>
      </header>

      {/* Toolbar */}
      <section className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="relative w-full max-w-xs">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Cari nama produk..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <span className="text-xs text-slate-500">
          {products.length} produk
        </span>
      </section>

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}{" "}
          <button
            type="button"
            onClick={fetchProducts}
            className="underline font-semibold"
          >
            Coba lagi
          </button>
        </div>
      )}

      {/* Grid */}
      <ProductGrid
        products={filteredProducts}
        loading={loadingList}
        onEdit={handleOpenEdit}
        onDelete={handleOpenDelete}
      />

      {/* Footer */}
      {!loadingList && (
        <footer className="mt-5 text-xs text-slate-400">
          Menampilkan {filteredProducts.length} dari {products.length} produk
        </footer>
      )}

      {/* Form Modal */}
      <ProductForm
        isOpen={formModal.isOpen}
        mode={formModal.mode}
        initialData={formModal.product}
        onClose={handleCloseForm}
        onSubmit={handleSaveProduct}
        loading={formLoading}
      />

      {/* Delete Confirm Modal */}
      {deleteModal.isOpen && deleteModal.product && (
        <div
          className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseDelete();
          }}
        >
          <div className="relative w-full max-w-sm bg-white rounded-2xl p-6 shadow-2xl text-center">
            <div className="mx-auto mb-4 w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-slate-900 mb-1">
              Hapus Produk?
            </h2>
            <p className="text-sm text-slate-500 mb-4">
              Produk yang dihapus tidak dapat dikembalikan.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 mb-5 text-left">
              <span className="block text-xs text-slate-400 mb-0.5">
                ID: {deleteModal.product.id}
              </span>
              <strong className="block text-sm font-bold text-slate-900">
                {deleteModal.product.name}
              </strong>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleCloseDelete}
                disabled={deleteLoading}
              >
                Batal
              </Button>
              <Button
                variant="danger"
                className="flex-1"
                onClick={handleConfirmDelete}
                disabled={deleteLoading}
              >
                {deleteLoading ? "Menghapus..." : "Hapus Produk"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
