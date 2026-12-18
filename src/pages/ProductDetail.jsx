import { Link, useParams } from "react-router-dom";
import { MdAddShoppingCart, MdBolt, MdStar } from "react-icons/md";
import { ROUTES } from "../constants";
import FormatCurrency from "../components/Shop/components/FormatCurrency";
import { useShoppingCart } from "../components/Shop/context/ShoppingCartContext";
import products from "../components/Shop/data/catalog";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const { addToCart, getItemQuantity, openBuyNowForProduct } = useShoppingCart();

  if (!product) {
    return (
      <section className="section-y">
        <div className="site-container">
          <div className="mx-auto max-w-xl rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              Product not found
            </p>
            <h1 className="mb-3 text-3xl font-bold">This item is no longer available.</h1>
            <p className="mb-6 text-[var(--color-text-muted)]">
              Return to the shop to explore products currently in stock.
            </p>
            <Link to={ROUTES.shop} className="btn-primary">
              Back to Shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const quantity = getItemQuantity(product.id);

  return (
    <section className="section-y">
      <div className="site-container">
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-muted)]" aria-label="Breadcrumb">
          <Link to={ROUTES.home} className="hover:text-[var(--color-accent)]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={ROUTES.shop} className="hover:text-[var(--color-accent)]">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--color-text)]">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-6">
            <img
              src={product.imgUrl}
              alt={product.name}
              className="mx-auto aspect-[4/3] max-h-[520px] w-full object-contain"
            />
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                className="h-20 w-24 rounded-lg border border-[var(--color-accent)] bg-[var(--color-surface)] p-2"
                aria-label={`Image principale de ${product.name}`}
              >
                <img src={product.imgUrl} alt="" className="h-full w-full object-contain" />
              </button>
            </div>
          </div>

          <article className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              {product.category}
            </p>
            <h1 className="text-3xl font-bold md:text-5xl">{product.name}</h1>
            <div className="mt-4 flex items-center gap-2 text-[var(--color-warning)]" aria-label={`Note ${product.rating} sur 5`}>
              {Array.from({ length: 5 }).map((_, index) => (
                <MdStar
                  key={index}
                  aria-hidden="true"
                  className={index < Math.round(product.rating) ? "opacity-100" : "opacity-30"}
                />
              ))}
              <span className="ml-2 text-sm font-semibold text-[var(--color-text-muted)]">
                {product.rating}/5
              </span>
            </div>
            <p className="mt-5 text-3xl font-bold text-[var(--color-accent)]">
              {FormatCurrency(product.price)}
            </p>
            <p className="mt-5 text-[var(--color-text-muted)]">{product.description}</p>

            {quantity > 0 && (
              <p className="mt-4 rounded-lg bg-[var(--color-surface-muted)] px-4 py-3 text-sm font-semibold">
                {quantity} item(s) already in your cart.
              </p>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => addToCart(product)} className="btn-primary text-[var(--color-textt-add-tocart)]">
                <MdAddShoppingCart aria-hidden="true" />
                Add to Cart
              </button>
              <button type="button" onClick={() => openBuyNowForProduct(product)} className="btn-accent">
                <MdBolt aria-hidden="true" />
                Buy Now
              </button>
            </div>

            <div className="mt-6 grid gap-3 border-t border-[var(--color-border)] pt-6 text-sm text-[var(--color-text-muted)] sm:grid-cols-3">
              <p>Fast delivery in Morocco</p>
              <p>Easy 7-day returns</p>
              <p>Pre-purchase support</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
