
import { useEffect, useState, useCallback } from "react";
import { ShopContext } from "./ShopContextInstance";
import Notification from "../components/common/Notification";

export const ShopProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("shopnest_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Cart loading error:", error);
      return [];
    }
  });

  const [notification, setNotification] = useState(null);

  const closeNotification = useCallback(() => {
    setNotification(null);
  }, []);

  // Central notification function
  const showNotification = useCallback((data) => {
    setNotification({
      ...data,
      id: Date.now(),
    });
  }, []);

  useEffect(() => {
    localStorage.setItem("shopnest_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add product to cart
  const addToCart = (product, quantity = 1) => {
    if (!product || !product._id) {
      showNotification({
        type: "error",
        message: "Invalid product!",
      });
      return;
    }

    if (product.stock <= 0) {
      showNotification({
        type: "error",
        message: "This product is out of stock!",
      });
      return;
    }

    const requestedQuantity = Math.max(
      1,
      Math.floor(Number(quantity) || 1)
    );

    const existingItem = cartItems.find(
      (item) => item._id === product._id
    );

    if (existingItem && existingItem.quantity >= product.stock) {
      showNotification({
        type: "error",
        message: "Maximum available stock already added!",
      });
      return;
    }

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item._id === product._id
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item._id === product._id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + requestedQuantity,
                  product.stock
                ),
                stock: product.stock,
              }
            : item
        );
      }

      return [
        ...prevItems,
        {
          ...product,
          quantity: Math.min(requestedQuantity, product.stock),
        },
      ];
    });

    showNotification({
      type: "cart",
      product,
    });
  };

  // Increase quantity
  const increaseQuantity = (productId) => {
    const item = cartItems.find(
      (item) => item._id === productId
    );

    if (!item) return;

    if (item.quantity >= item.stock) {
      showNotification({
        type: "error",
        message: "Maximum available stock reached!",
      });
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (productId) => {
    const item = cartItems.find(
      (item) => item._id === productId
    );

    if (!item) return;

    if (item.quantity === 1) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Remove product
  const removeFromCart = (productId) => {
    const itemExists = cartItems.some(
      (item) => item._id === productId
    );

    if (!itemExists) return;

    setCartItems((prevItems) =>
      prevItems.filter((item) => item._id !== productId)
    );

    showNotification({
      type: "info",
      message: "Product removed from cart.",
    });
  };

  // Clear cart
  const clearCart = () => {
    if (cartItems.length === 0) return;

    setCartItems([]);

    showNotification({
      type: "info",
      message: "Cart cleared successfully.",
    });
  };

  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount,
        showNotification,
      }}
    >
      {children}

      <Notification
        key={notification?.id || "empty"}
        notification={notification}
        onClose={closeNotification}
      />
    </ShopContext.Provider>
  );
};
