const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

/**
 * GET /products — ambil semua produk
 */
export async function getAllProducts() {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error("Gagal mengambil data produk");
  return res.json();
}

/**
 * GET /products/:id — ambil produk berdasarkan ID
 */
export async function getProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Gagal mengambil detail produk");
  return res.json();
}

/**
 * POST /products — tambah produk baru
 */
export async function createProduct(data) {
  const res = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Gagal menambah produk");
  return res.json();
}

/**
 * PUT /products/:id — update seluruh data produk
 */
export async function updateProduct(id, data) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Gagal memperbarui produk");
  return res.json();
}

/**
 * DELETE /products/:id — hapus produk
 */
export async function deleteProduct(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Gagal menghapus produk");
  return true;
}
