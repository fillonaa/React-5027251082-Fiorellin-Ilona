import { useEffect, useState } from "react";
import Button from "../atoms/Button";
import Input from "../atoms/Input";

/**
 * Organism: ProductForm
 * Form modal untuk Tambah / Edit produk.
 * Mendukung mode: "add" | "edit"
 */
export default function ProductForm({
  isOpen,
  mode,
  initialData,
  onClose,
  onSubmit,
  loading = false,
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [nameError, setNameError] = useState("");
  const [priceError, setPriceError] = useState("");

  useEffect(() => {
    if (isOpen) {
      if (mode === "edit" && initialData) {
        setName(initialData.name);
        setPrice(String(initialData.price));
      } else {
        setName("");
        setPrice("");
      }
      setNameError("");
      setPriceError("");
    }
  }, [isOpen, mode, initialData]);

  if (!isOpen) return null;

  const isEdit = mode === "edit";

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const numericPrice = Number(price);

    let valid = true;
    if (!trimmedName) {
      setNameError("Nama produk wajib diisi.");
      valid = false;
    } else {
      setNameError("");
    }
    if (!numericPrice || numericPrice <= 0) {
      setPriceError("Harga harus lebih dari 0.");
      valid = false;
    } else {
      setPriceError("");
    }
    if (!valid) return;

    onSubmit({
      id: isEdit ? initialData.id : undefined,
      name: trimmedName,
      price: numericPrice,
    });
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-xl leading-none"
        >
          &times;
        </button>

        <h2 className="text-lg font-bold text-slate-900 mb-0.5">
          {isEdit ? "Edit Produk" : "Tambah Produk"}
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          {isEdit
            ? "Perbarui informasi produk yang dipilih."
            : "Masukkan informasi produk baru."}
        </p>

        {isEdit && initialData && (
          <p className="text-xs font-semibold text-blue-700 mb-3">
            ID: {initialData.id}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <Input
            id="productName"
            label="Nama Produk"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isEdit ? "" : "Contoh: Pulpen"}
            error={nameError}
            autoFocus
          />
          <Input
            id="productPrice"
            label="Harga (Rp)"
            type="number"
            min="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder={isEdit ? "" : "Contoh: 5000"}
            error={priceError}
            helperText="Harga harus lebih dari 0."
          />

          <div className="flex gap-3 mt-5">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={loading}
            >
              Batal
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="flex-1"
              disabled={loading}
            >
              {loading
                ? "Menyimpan..."
                : isEdit
                ? "Simpan Perubahan"
                : "Simpan Produk"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
