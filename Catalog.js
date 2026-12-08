import { useCatalog } from "./CatalogViewModel.js";

function badgeClass(label) {
  if (label === "Sold out") return "badge out";
  if (label === "Low stock") return "badge low";
  return "badge";
}

function ProductCard({ p }) {
  return (
    <li className="card">
      <h2>{p.name}</h2>
      <p className="price">₱{Number(p.price).toLocaleString()}</p>
      <p className={badgeClass(p.stockStatus)}>{p.stockStatus}</p>
      {p.stock === 0 ? (
        <button className="btn" disabled>Sold out</button>
      ) : (
        <a className="btn" href={`detail.html?id=${p.id}`}>View</a>
      )}
    </li>
  );
}

function Catalog() {
  const { status, products, error, query, search, retry } = useCatalog();

  return (
    <main>
      <h1>Browse</h1>
      <input
        type="search"
        value={query}
        onChange={(e) => search(e.target.value)}
        placeholder="Search by name"
        aria-label="Search products"
      />

      {status === "loading" && <p className="message">Loading products...</p>}

      {status === "empty" && (
        <p className="message">No products match "{query}".</p>
      )}

      {status === "error" && (
        <div className="message">
          <p className="error">{error}</p>
          <button className="btn" onClick={retry}>Retry</button>
        </div>
      )}

      {status === "ready" && (
        <ul className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </ul>
      )}
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Catalog />);