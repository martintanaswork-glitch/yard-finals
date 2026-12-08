import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

const headers = { apikey: SUPABASE_PUBLISHABLE_KEY };

// One small helper so every call fails the same way.
async function getRows(path, failMessage) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { headers });
  if (!res.ok) throw new Error(`${failMessage} (${res.status})`);
  return await res.json(); // always an array
}

// List, all or narrowed by a search word.
export function fetchProducts(q = "") {
  let path = "products?select=id,sku,name,category,price,stock&order=name";
  if (q) {
    path += `&name=ilike.*${encodeURIComponent(q)}*`;
  }
  return getRows(path, "Could not load products");
}

// Home: three featured in-stock items (the priciest first).
export function fetchFeatured() {
  return getRows(
    "products?select=id,name,price,stock&stock=gt.0&order=price.desc&limit=3",
    "Could not load featured products"
  );
}

// Detail: one row by id, or null if there is none.
export async function fetchProduct(id) {
  const rows = await getRows(
    `products?select=*&id=eq.${encodeURIComponent(id)}`,
    "Could not load product"
  );
  return rows.length === 0 ? null : rows[0];
}