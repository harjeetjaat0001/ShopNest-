
import { useEffect, useState, useCallback } from "react";
import { ShopContext } from "./ShopContextInstance";
import Notification from "../components/common/Notification";
import api from "../services/api";
import { useAuth } from "./useAuth";

export const ShopProvider = ({ children }) => {
  const { user } = useAuth();

  // CART STATE
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("shopnest_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Cart loading error:", error);
      return [];
    }
  });

  // WISHLIST STATE
  const [wishlist, setWishlist] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  // NOTIFICATION STATE
  const [notification, setNotification] = useState(null);

  const closeNotification = useCallback(() => {
    setNotification(null);
  }, []);

  const showNotification = useCallback((data) => {
    setNotification({
      ...data,
      id: Date.now(),
    });
  }, []);

  // SAVE CART
  useEffect(() => {
    localStorage.setItem("shopnest_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // FETCH USER WISHLIST
  useEffect(() => {
    let cancelled = false;

    const fetchWishlist = async () => {
      if (!user) {
        setWishlist([]);
        setWishlistLoading(false);
        return;
      }

      try {
        setWishlistLoading(true);

        const response = await api.get("/wishlist");

        if (!cancelled) {
          setWishlist(response.data.wishlist || []);
        }
      } catch (error) {
        console.error(
          "Wishlist fetch error:",
          error.response?.data?.message || error.message
        );

        if (!cancelled) {
          showNotification({
            type: "error",
            message: "Unable to load wishlist.",
          });
        }
      } finally {
        if (!cancelled) {
          setWishlistLoading(false);
        }
      }
    };

    fetchWishlist();

    return () => {
      cancelled = true;
    };
  }, [user, showNotification]);

  // ADD TO CART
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

  // INCREASE CART QUANTITY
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

  // DECREASE CART QUANTITY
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

  // REMOVE FROM CART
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

  // CLEAR CART
  const clearCart = () => {
    if (cartItems.length === 0) return;

    setCartItems([]);

    showNotification({
      type: "info",
      message: "Cart cleared successfully.",
    });
  };

  // CHECK WISHLIST
  const isInWishlist = (productId) => {
    return wishlist.some(
      (item) => item._id === productId
    );
  };

  // ADD OR REMOVE WISHLIST PRODUCT
  const toggleWishlist = async (product) => {
    if (!user) {
      showNotification({
        type: "info",
        message: "Please login to use your wishlist.",
      });
      return false;
    }

    if (!product?._id) return false;

    const alreadySaved = isInWishlist(product._id);

    try {
      if (alreadySaved) {
        await api.delete(`/wishlist/${product._id}`);

        setWishlist((prev) =>
          prev.filter((item) => item._id !== product._id)
        );

        showNotification({
          type: "info",
          message: "Product removed from wishlist.",
        });
      } else {
        await api.post(`/wishlist/${product._id}`);

        setWishlist((prev) => [...prev, product]);

        showNotification({
          type: "success",
          message: "Product added to wishlist.",
        });
      }

      return true;
    } catch (error) {
      console.error(
        "Wishlist update error:",
        error.response?.data?.message || error.message
      );

      showNotification({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to update wishlist.",
      });

      return false;
    }
  };

  // REMOVE WISHLIST PRODUCT
  const removeFromWishlist = async (productId) => {
    try {
      await api.delete(`/wishlist/${productId}`);

      setWishlist((prev) =>
        prev.filter((item) => item._id !== productId)
      );

      showNotification({
        type: "info",
        message: "Product removed from wishlist.",
      });
    } catch (error) {
      console.error("Remove wishlist error:", error);

      showNotification({
        type: "error",
        message: "Unable to remove product.",
      });
    }
  };

  // CART TOTAL
  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  // CART COUNT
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

        wishlist,
        wishlistLoading,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,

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
