import { useProduct } from "./CatalogViewModel.js";

function Detail() {
  // The id comes from the address: detail.html?id=3
  const id = new URLSearchParams(window.location.search).get("id");
  const { status, product, error, retry } = useProduct(id);

  return (
    <main>
      <p><a href="list.html">&larr; Back to Browse</a></p>

      {status === "loading" && <p className="message">Loading product...</p>}

      {status === "notfound" && (
        <div className="message">
          <h1>Product not found</h1>
          <p>We couldn't find a product with id "{id}".</p>
          <a className="btn" href="list.html">Back to Browse</a>
        </div>
      )}

      {status === "error" && (
        <div className="message">
          <p className="error">{error}</p>
          <button className="btn" onClick={retry}>Retry</button>
        </div>
      )}

      {status === "ready" && (
        <div className="card">
          <h1>{product.name}</h1>
          <p className="price">₱{Number(product.price).toLocaleString()}</p>
          <p>Category: {product.category}</p>
          <p>SKU: {product.sku}</p>
          <p className={product.stockStatus === "Sold out" ? "badge out" : "badge"}>
            {product.stockStatus} ({product.stock} in stock)
          </p>
        </div>
      )}
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Detail />);