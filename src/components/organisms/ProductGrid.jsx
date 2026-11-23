import ProductCard from "../molecules/ProductCard";

/**
 * Organism: ProductGrid
 * Menampilkan daftar produk dalam grid responsif.
 */
export default function ProductGrid({ products, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="col-span-full flex justify-center py-16">
        <div className="text-slate-500 text-sm">Memuat produk...</div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="col-span-full border border-dashed border-slate-300 rounded-xl py-12 text-center text-slate-400 text-sm">
        Tidak ada produk yang cocok dengan pencarian.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
