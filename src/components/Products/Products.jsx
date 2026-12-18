import Heading from "../Shared/Heading";
import ProductCard from "./ProductCard";
import products from "../Shop/data/catalog";

const Products = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="section-y">
      <div className="site-container">
        <Heading title="Featured Products" subtitle="Handpicked for your home" />
        {featuredProducts.length === 0 ? (
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
            <h3 className="mb-2 text-xl font-bold">No products available</h3>
            <p className="text-[var(--color-text-muted)]">
              Our team is preparing a fresh selection for your home.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
