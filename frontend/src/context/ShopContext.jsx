
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ShopContext } from "./ShopContextInstance";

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

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem("shopnest_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add product to cart
  const addToCart = (product, quantity = 1) => {
    if (!product || !product._id) {
      toast.error("Invalid product!");
      return;
    }

    if (product.stock <= 0) {
      toast.error("This product is out of stock!");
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
      toast.warning("Maximum available stock already added!");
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

    toast.success(`${product.name} added to cart!`);
  };

  // Increase quantity
  const increaseQuantity = (productId) => {
    const item = cartItems.find(
      (item) => item._id === productId
    );

    if (!item) return;

    if (item.quantity >= item.stock) {
      toast.warning("Maximum available stock reached!");
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

    toast.success("Quantity increased!");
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

    toast.info("Quantity decreased!");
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

    toast.info("Product removed from cart!");
  };

  // Clear cart
  const clearCart = () => {
    if (cartItems.length === 0) return;

    setCartItems([]);
    toast.info("Cart cleared successfully!");
  };

  // Calculate total
  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  // Calculate item count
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
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
