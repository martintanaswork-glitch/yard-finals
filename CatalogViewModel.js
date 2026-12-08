import { fetchProducts, fetchFeatured, fetchProduct } from "./CatalogModel.js";

// THE ONE COMPUTED FIELD. It is not a column in the table and it is
// not written in the JSX. Exported so you can test it in the Console.
export function stockStatus(stock) {
  if (stock === 0) return "Sold out";
  if (stock <= 3) return "Low stock";
  return "In stock";
}

function addStatus(product) {
  return { ...product, stockStatus: stockStatus(product.stock) };
}

// ----- List screen -----
export function useCatalog() {
  const [status, setStatus] = React.useState("loading"); // loading | empty | error | ready
  const [products, setProducts] = React.useState([]);
  const [error, setError] = React.useState("");
  const [query, setQuery] = React.useState("");

  const load = React.useCallback(async (q) => {
    setStatus("loading");
    try {
      const rows = await fetchProducts(q);
      setProducts(rows.map(addStatus));
      setStatus(rows.length === 0 ? "empty" : "ready");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, []);

  React.useEffect(() => {
    load(query);
  }, [query, load]);

  return {
    status,
    products,
    error,
    query,
    search: (q) => setQuery(q),
    retry: () => load(query),
  };
}

// ----- Home screen -----
export function useFeatured() {
  const [status, setStatus] = React.useState("loading");
  const [products, setProducts] = React.useState([]);
  const [error, setError] = React.useState("");

  const load = React.useCallback(async () => {
    setStatus("loading");
    try {
      const rows = await fetchFeatured();
      setProducts(rows.map(addStatus));
      setStatus(rows.length === 0 ? "empty" : "ready");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  return { status, products, error, retry: load };
}

// ----- Detail screen -----
export function useProduct(id) {
  const [status, setStatus] = React.useState("loading"); // loading | notfound | error | ready
  const [product, setProduct] = React.useState(null);
  const [error, setError] = React.useState("");

  const load = React.useCallback(async () => {
    setStatus("loading");
    // A missing or non-numeric id can never match a row.
    if (!/^\d+$/.test(String(id))) {
      setStatus("notfound");
      return;
    }
    try {
      const row = await fetchProduct(id);
      if (row === null) {
        setStatus("notfound");
      } else {
        setProduct(addStatus(row));
        setStatus("ready");
      }
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, [id]);

  React.useEffect(() => {
    load();
  }, [load]);

  return { status, product, error, retry: load };
}