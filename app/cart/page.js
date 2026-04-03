"use client";

import Link from "next/link";
import CartItem from "@/components/CartItem";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const { cartItems, cartTotal, removeFromCart, updateQuantity } = useCart();

  return (
    <main className="screen-container pb-nav">
      <header className="page-title-row">
        <h1>My Cart</h1>
      </header>

      {!cartItems.length ? (
        <section className="empty-wrap">
          <h2>Your cart is empty</h2>
          <p>Start adding festival offers from home page.</p>
          <Link href="/" className="cta-btn">
            Shop Now
          </Link>
        </section>
      ) : (
        <>
          <section className="cart-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={() => updateQuantity(item.id, 1)}
                onDecrease={() => updateQuantity(item.id, -1)}
                onRemove={() => removeFromCart(item.id)}
              />
            ))}
          </section>

          <section className="checkout-bar">
            <div>
              <p>Total</p>
              <h3>₹ {cartTotal.toLocaleString("en-IN")}</h3>
            </div>
            <button className="add-btn">Checkout</button>
          </section>
        </>
      )}
    </main>
  );
}
