import { Link } from "react-router-dom";
import { MdOutlineShoppingCart, MdDeleteOutline } from "react-icons/md";
import { useShoppingCart } from "../components/Shop/context/ShoppingCartContext";
import FormatCurrency from "../components/Shop/components/FormatCurrency";
import storeItems from "../components/Shop/data/catalog";
import { ROUTES } from "../constants";

const CartPage = () => {
  const {
    cartItems,
    increaseCartQuantity,
    decreaseCartQuantity,
    removeFromCart,
    openBuyNowForCart,
    clearCart,
  } = useShoppingCart();

  // Group items by id and calculate totals
  const groupedItems = cartItems.reduce((acc, item) => {
    const existingItem = acc.find((i) => i.id === item.id);
    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      acc.push({ ...item });
    }
    return acc;
  }, []);

  // Get detailed items with catalog info
  const itemsWithDetails = groupedItems
    .map((item) => {
      const catalogItem = storeItems.find((product) => product.id === item.id);
      return catalogItem ? { ...catalogItem, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  // Calculate totals
  const subtotal = itemsWithDetails.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal; // Taxes and delivery calculated at checkout

  if (itemsWithDetails.length === 0) {
    return (
      <div className="site-container section-y">
        <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-muted)] p-8 text-center">
          <div className="mb-6 grid h-20 w-20 place-items-center rounded-full bg-[var(--color-surface)] text-[var(--color-accent)] shadow-[var(--shadow-card)]">
            <MdOutlineShoppingCart className="text-5xl" />
          </div>
          <h2 className="mb-3 text-3xl font-bold">Your cart is empty</h2>
          <p className="mb-8 max-w-md text-[var(--color-text-muted)]">
            Explore the collection and add pieces that fit your room, style, and budget.
          </p>
          <Link
            to={ROUTES.shop}
            className="inline-block rounded-full bg-[var(--color-accent)] px-8 py-3 font-semibold text-[var(--color-surface)] transition hover:bg-[var(--color-accent)]/90"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="site-container section-y">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">Shopping Cart</h1>
          <p className="mt-2 text-[var(--color-text-muted)]">
            {itemsWithDetails.length} item{itemsWithDetails.length === 1 ? "" : "s"} in your cart
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="rounded-full border border-red-300 px-5 py-2 font-semibold text-red-600 transition hover:bg-red-50"
          aria-label="Clear all items from cart"
        >
          Clear All
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {itemsWithDetails.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] transition hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="flex-shrink-0">
                  <img
                    src={item.imgUrl}
                    alt={item.name}
                    className="h-24 w-28 rounded-xl object-contain p-2"
                    style={{ background: "var(--color-surface-muted)" }}
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-[var(--color-text)]">{item.name}</h3>
                      <p className="text-sm text-[var(--color-text-muted)]">{item.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center justify-center h-8 w-8 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-text-muted)] transition hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/20"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <MdDeleteOutline className="text-lg" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm text-[var(--color-text-muted)]">Unit Price</p>
                      <p className="font-semibold text-[var(--color-text)]">{FormatCurrency(item.price)}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decreaseCartQuantity(item.id)}
                        className="grid h-9 w-9 place-items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-muted)] font-semibold transition hover:bg-[var(--color-surface)]"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        −
                      </button>
                      <span className="min-w-10 text-center font-semibold text-[var(--color-text)]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => increaseCartQuantity(item.id)}
                        className="grid h-9 w-9 place-items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-muted)] font-semibold transition hover:bg-[var(--color-surface)]"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-[var(--color-text-muted)]">Subtotal</p>
                      <p className="font-semibold text-[var(--color-accent)]">
                        {FormatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="mb-4 text-xl font-bold text-[var(--color-text)]">Order Summary</h2>

            <div className="space-y-3 border-b border-[var(--color-border)] pb-4">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-text-muted)]">Subtotal</span>
                <span className="text-[var(--color-text)]">{FormatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-text-muted)]">Delivery</span>
                <span className="text-[var(--color-text-muted)]">Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-text-muted)]">Taxes</span>
                <span className="text-[var(--color-text-muted)]">Calculated at checkout</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between">
              <span className="font-bold text-[var(--color-text)]">Total</span>
              <span className="text-2xl font-bold text-[var(--color-accent)]">{FormatCurrency(total)}</span>
            </div>

            <button
              type="button"
              onClick={openBuyNowForCart}
              className="mt-6 w-full rounded-full bg-[var(--color-accent)] py-3 font-semibold text-[var(--color-surface)] transition hover:bg-[var(--color-accent)]/90"
            >
              Proceed to Checkout
            </button>

            <Link
              to={ROUTES.shop}
              className="mt-3 block text-center rounded-full border border-[var(--color-border)] py-3 font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
