import { Link } from "react-router-dom";
import { MdAddShoppingCart, MdBolt } from "react-icons/md";
import { useState } from "react";
import { ROUTES } from "../../constants";
import { useShoppingCart } from "../Shop/context/ShoppingCartContext";
import FormatCurrency from "../Shop/components/FormatCurrency";

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart, openBuyNowForProduct } = useShoppingCart();
  const [isAdded, setIsAdded] = useState(false);
  const productPath = `${ROUTES.product}/${product.id}`;

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    window.setTimeout(() => setIsAdded(false), 1000);
  };

  return (
    <article
      className="animate-card-enter group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <Link
        to={productPath}
        className="flex h-[220px] items-center justify-center bg-[var(--color-surface-muted)] p-6"
        aria-label={`Voir ${product.name}`}
      >
        <img
          src={product.imgUrl}
          alt={product.name}
          className="h-full max-h-[160px] w-full max-w-[160px] object-contain transition duration-300 ease-in-out group-hover:scale-[1.04]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
          {product.category}
        </p>
        <Link to={productPath} className="mb-2 block">
          <h3 className="text-base font-semibold text-[var(--color-text)] transition hover:text-[var(--color-accent)]">
            {product.name}
          </h3>
        </Link>
        <p className="mb-4 line-clamp-2 text-sm text-[var(--color-text-muted)]">
          {product.description}
        </p>
        <p className="mt-auto text-xl font-bold text-[var(--color-accent)]">
          {FormatCurrency(product.price)}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[var(--color-primary)] px-3 py-2 text-xs font-semibold whitespace-nowrap text-[var(--color-textt-add-tocart)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] sm:text-sm"
          >
            <MdAddShoppingCart aria-hidden="true" className="text-base" />
            {isAdded ? "Added!" : "Add to Cart"}
          </button>
          <button
            type="button"
            onClick={() => openBuyNowForProduct(product)}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-3 py-2 text-xs font-semibold whitespace-nowrap text-[var(--color-textt-BuyNow)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] sm:text-sm"
          >
            <MdBolt aria-hidden="true" className="text-base" />
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
