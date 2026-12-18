import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS } from "../../../constants";
import BuyNowModal from "../../BuyNowModal/BuyNowModal";
import storeItems from "../data/catalog";

const ShoppingCartContext = createContext({});

const getInitialCartItems = () => {
  try {
    const storedCart = localStorage.getItem(STORAGE_KEYS.cart);
    const items = JSON.parse(storedCart || '[]');
    return Array.isArray(items) ? items.filter(item =>
      storeItems.some(product => product.id === item?.id) &&
      Number.isSafeInteger(item.quantity) && item.quantity > 0
    ) : [];
  } catch {
    return [];
  }
};

const ShoppingCartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getInitialCartItems);
  const [buyNowState, setBuyNowState] = useState({ isOpen: false, title: "Checkout", items: [] });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
  }, [cartItems]);

  const cartQuantity = useMemo(
    () => cartItems.reduce((quantity, item) => item.quantity + quantity, 0),
    [cartItems]
  );

  const getItemQuantity = (id) => cartItems.find((item) => item.id === id)?.quantity || 0;

  const getDetailedItems = (sourceItems) =>
    sourceItems
      .map((item) => {
        const catalogItem = storeItems.find((product) => product.id === item.id);
        return catalogItem ? { ...catalogItem, quantity: item.quantity } : null;
      })
      .filter(Boolean);

  const openBuyNowForProduct = (product) => {
    const productQuantity = Math.max(getItemQuantity(product.id), 1);
    const cartWithoutProduct = cartItems.filter((item) => item.id !== product.id);
    setBuyNowState({
      isOpen: true,
      title: product.name,
      items: [
        ...getDetailedItems(cartWithoutProduct),
        {
          ...product,
          quantity: productQuantity,
        },
      ],
    });
  };

  const openBuyNowForCart = () => {
    setBuyNowState({ isOpen: true, title: "Checkout", items: getDetailedItems(cartItems) });
  };

  const closeBuyNow = () => {
    setBuyNowState({ isOpen: false, title: "Checkout", items: [] });
  };

  const increaseCartQuantity = (id) => {
    const numericId = typeof id === "object" ? id?.id : id;
    setCartItems((currentItems) => {
      if (currentItems.find((item) => item.id === numericId) == null) {
        return [...currentItems, { id: numericId, quantity: 1 }];
      }

      return currentItems.map((item) =>
        item.id === numericId ? { ...item, quantity: item.quantity + 1 } : item
      );
    });
  };

  // addToCart accepts a full product object (as called from product cards)
  // and delegates to increaseCartQuantity using the product's id.
  const addToCart = (product) => {
    const id = product && typeof product === "object" ? product.id : product;
    increaseCartQuantity(id);
  };

  const decreaseCartQuantity = (id) => {
    setCartItems((currentItems) => {
      if (currentItems.find((item) => item.id === id)?.quantity === 1) {
        return currentItems.filter((item) => item.id !== id);
      }

      return currentItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const removeFromCart = (id) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  return (
    <ShoppingCartContext.Provider
      value={{
        getItemQuantity,
        increaseCartQuantity,
        decreaseCartQuantity,
        removeFromCart,
        addToCart,
        openBuyNowForProduct,
        openBuyNowForCart,
        closeBuyNow,
        clearCart,
        cartQuantity,
        cartItems,
      }}
    >
      {children}
      <BuyNowModal
        isOpen={buyNowState.isOpen}
        title={buyNowState.title}
        items={buyNowState.items}
        onClose={closeBuyNow}
        onSuccess={clearCart}
      />
    </ShoppingCartContext.Provider>
  );
};

export default ShoppingCartProvider;

export const useShoppingCart = () => useContext(ShoppingCartContext);
