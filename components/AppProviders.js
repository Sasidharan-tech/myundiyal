"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CartProvider } from "@/components/CartContext";

export default function AppProviders({ children }) {
  return (
    <CartProvider>
      {children}
      <ToastContainer
        position="top-center"
        autoClose={1400}
        hideProgressBar
        newestOnTop
      />
    </CartProvider>
  );
}
