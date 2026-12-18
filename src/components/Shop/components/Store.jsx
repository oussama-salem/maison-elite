import { useMemo, useState } from "react";
import ProductCard from "../../Products/ProductCard";
import products from "../data/catalog";

const categories = ["Tous", ...Array.from(new Set(products.map((product) => product.category)))];

const Store = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = category === "Tous" || product.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <section className="section-y">
      <div className="site-container">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              Shop
            </p>
            <h1 className="text-3xl font-bold md:text-5xl">Everything for a well-equipped home</h1>
            <p className="mt-3 max-w-2xl text-[var(--color-text-muted)]">
              Useful appliances, decor accessories, and everyday essentials selected for a modern interior.
            </p>
          </div>
          <label className="block min-w-0 md:w-80">
            <span className="mb-2 block text-sm font-semibold">Search</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="form-input"
              placeholder="Product, use case, category"
            />
          </label>
        </div>

        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`min-h-11 rounded-lg border px-4 text-sm font-semibold transition ${
                category === item
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-primary-contrast)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
            <h2 className="mb-2 text-2xl font-bold">No products found</h2>
            <p className="text-[var(--color-text-muted)]">
              Try a different keyword or category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Store;
