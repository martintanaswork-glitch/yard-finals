import { useFeatured } from "./CatalogViewModel.js";

function Home() {
  const { status, products, error, retry } = useFeatured();

  return (
    <main>
      <h1>The NFL gear your city doesn't stock.</h1>
      <p>Authentic-feel NFL jerseys, hoodies and tees, delivered locally in pesos.</p>
      <a className="btn" href="list.html">Browse the shop</a>

      <h2>Featured</h2>
      {status === "loading" && <p className="message">Loading featured items...</p>}
      {status === "empty" && <p className="message">No featured items right now.</p>}
      {status === "error" && (
        <div className="message">
          <p className="error">{error}</p>
          <button className="btn" onClick={retry}>Retry</button>
        </div>
      )}
      {status === "ready" && (
        <ul className="grid">
          {products.map((p) => (
            <li className="card" key={p.id}>
              <h2>{p.name}</h2>
              <p className="price">₱{Number(p.price).toLocaleString()}</p>
              <a className="btn" href={`detail.html?id=${p.id}`}>View</a>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Home />);