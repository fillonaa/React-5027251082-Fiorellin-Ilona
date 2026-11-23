/**
 * Atom: Button
 * Komponen tombol reusable dengan varian tampilan.
 */
export default function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  onClick,
}) {
  const base =
    "inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg border transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-blue-700 text-white border-transparent hover:bg-blue-800",
    danger: "bg-red-600 text-white border-transparent hover:bg-red-700",
    outline:
      "bg-white text-slate-700 border-slate-200 hover:bg-slate-50",
    edit: "bg-white text-blue-700 border-slate-200 hover:bg-blue-50 hover:border-blue-200",
    delete:
      "bg-white text-red-600 border-slate-200 hover:bg-red-50 hover:border-red-200",
    ghost: "bg-transparent text-blue-700 border-transparent hover:bg-blue-50",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant] ?? variants.primary} ${className}`}
    >
      {children}
    </button>
  );
}
