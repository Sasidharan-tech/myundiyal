"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";

function SkeletonCard() {
  return <div className="skeleton-card" aria-hidden />;
}

export default function ProductGrid({ products, variant = "default" }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);

    return () => clearTimeout(timer);
  }, [products]);

  if (loading) {
    return (
      <div className="product-grid">
        {Array.from({ length: 4 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return <p className="empty-copy">No matching products found.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} variant={variant} />
      ))}
    </div>
  );
}
