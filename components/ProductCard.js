"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartContext";

export default function ProductCard({ product, variant = "default" }) {
  const { addToCart } = useCart();
  const isBox = variant === "box";

  return (
    <article className={`product-card ${isBox ? "box-card" : ""}`}>
      <Link href={`/product/${product.id}`} className="product-image-wrap">
        <Image
          src={product.image}
          alt={product.title}
          width={640}
          height={420}
          loading="lazy"
          sizes="(max-width: 480px) 46vw, 220px"
        />
      </Link>

      <div className="product-content">
        <Link href={`/product/${product.id}`} className="product-title-link">
          <h3>{product.title}</h3>
        </Link>
        <p className="product-description">{product.description}</p>

        <div className="price-row">
          <span className="price-main">₹ {product.price.toLocaleString("en-IN")}</span>
          <span className="price-cut">
            ₹ {product.originalPrice.toLocaleString("en-IN")}
          </span>
        </div>

        {isBox ? (
          <button className="box-add-btn" onClick={() => addToCart(product)}>
            Add
          </button>
        ) : (
          <button className="add-btn" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        )}
      </div>
    </article>
  );
}
