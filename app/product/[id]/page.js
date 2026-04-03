"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FiMinus, FiPlus } from "react-icons/fi";
import { useCart } from "@/components/CartContext";
import { products } from "@/data/products";

export default function ProductDetailsPage() {
  const params = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const product = useMemo(
    () => products.find((item) => item.id === params.id),
    [params.id]
  );

  if (!product) {
    return (
      <main className="screen-container pb-nav">
        <section className="empty-wrap">
          <h2>Product not found</h2>
          <p>The selected product is unavailable.</p>
          <Link href="/" className="cta-btn">
            Go Home
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="screen-container pb-nav">
      <section className="detail-wrap">
        <Image
          src={product.image}
          alt={product.title}
          className="detail-image"
          width={640}
          height={420}
          sizes="(max-width: 480px) 100vw, 480px"
          priority
        />

        <div className="detail-content">
          <h1>{product.title}</h1>
          <p className="detail-description">{product.description}</p>

          <div className="price-row detail-price-row">
            <span className="price-main">₹ {product.price.toLocaleString("en-IN")}</span>
            <span className="price-cut">
              ₹ {product.originalPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="detail-qty-row">
            <button
              className="qty-btn"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              aria-label="Decrease quantity"
            >
              <FiMinus size={15} />
            </button>
            <span className="detail-qty">{quantity}</span>
            <button
              className="qty-btn"
              onClick={() => setQuantity((value) => value + 1)}
              aria-label="Increase quantity"
            >
              <FiPlus size={15} />
            </button>
          </div>

          <button className="add-btn detail-add" onClick={() => addToCart(product, quantity)}>
            Add to Cart
          </button>
        </div>
      </section>
    </main>
  );
}
