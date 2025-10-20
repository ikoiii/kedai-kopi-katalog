import { useState, useMemo, useCallback } from "react";

export default function useCart() {
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "" });

  const showToast = useCallback((message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2000);
  }, []);

  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        showToast(`✅ ${product.nama} ditambah lagi!`);
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      showToast(`✅ ${product.nama} ditambahkan!`);
      return [...prev, { ...product, quantity: 1 }];
    });
  }, [showToast]);

  const updateCart = useCallback((id, quantity) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }, []);

  const removeFromCart = useCallback((id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const cartTotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.harga * item.quantity,
        0
      ),
    [cartItems]
  );

  const cartItemCount = useMemo(
    () => cartItems.reduce((count, item) => count + item.quantity, 0),
    [cartItems]
  );

  return {
    cartItems,
    addToCart,
    updateCart,
    removeFromCart,
    cartTotal,
    cartItemCount,
    toastMessage: toast.message,
    toastShow: toast.show,
  };
}