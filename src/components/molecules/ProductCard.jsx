import { Link } from "react-router";
import Button from "../atoms/Button";
import { formatRupiah } from "../../utils/formatRupiah";

/**
 * Molecule: ProductCard
 * Kartu tampilan singkat sebuah produk dengan aksi Edit & Hapus.
 */
export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow duration-150">
      <div>
        <span className="block text-xs text-slate-400 mb-1">ID: {product.id}</span>
        <Link
          to={`/products/${product.id}`}
          className="block text-base font-bold text-slate-900 hover:text-blue-700 transition-colors mb-1"
        >
          {product.name}
        </Link>
        <p className="text-base font-bold text-blue-700">
          {formatRupiah(product.price)}
        </p>
      </div>

      <div className="flex gap-2">
        <Button
          variant="edit"
          className="flex-1 text-xs py-1.5"
          onClick={() => onEdit(product)}
        >
          Edit
        </Button>
        <Button
          variant="delete"
          className="flex-1 text-xs py-1.5"
          onClick={() => onDelete(product)}
        >
          Hapus
        </Button>
      </div>
    </article>
  );
}
