import { createContext, useContext, useState, useEffect } from "react";
import { authFetch, getAccessToken } from "../utils/auth";
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;

  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  // =========================
  // FETCH CART
  // =========================
  const fetchCart = async () => {
    try {
      const response = await authFetch(`${BASEURL}/api/cart/`, {
        credentials: "include", // ✅ send Django session cookie
      });

      /* if (!response.ok) {
        throw new Error("Failed to fetch cart");
      } */

      const data = await response.json();

      setCartItems(data.items || []);
      setTotal(data.total || 0);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  // Load cart on app start
  useEffect(() => {
    fetchCart();
  }, []);

  // =========================
  // ADD TO CART
  // =========================
  const addToCart = async (productID) => {
    try {
      const response = await authFetch(`${BASEURL}/api/cart/add/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ product_id: productID }),
      });

      if (!response.ok) {
        throw new Error("Failed to add item");
      }

      await fetchCart();
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  // =========================
  // REMOVE FROM CART
  // =========================
  const removeFromCart = async (itemID) => {
    try {
      const response = await authFetch(`${BASEURL}/api/cart/remove/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ item_id: itemID }),
      });

      if (!response.ok) {
        throw new Error("Failed to remove item");
      }

      await fetchCart();
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  // =========================
  // UPDATE QUANTITY
  // =========================
  const updateQuantity = async (itemID, quantity) => {
    try {
      // remove if quantity < 1
      if (quantity < 1) {
        await removeFromCart(itemID);
        return;
      }

      const response = await authFetch(`${BASEURL}/api/cart/update/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          item_id: itemID,
          quantity: quantity,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update quantity");
      }

      await fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const clearCart = () => {
    setCartItems([]);
    setTotal(0);
  }

  // =========================
  // CONTEXT VALUE
  // =========================
  return (
    <CartContext.Provider
      value={{
        cartItems,
        total,
        fetchCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// =========================
// CUSTOM HOOK
// =========================
export const useCart = () => {
  return useContext(CartContext);
};