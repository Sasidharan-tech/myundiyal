"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FiZap } from "react-icons/fi";
import BannerSlider from "@/components/BannerSlider";
import CategoryList from "@/components/CategoryList";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import Header from "@/components/Header";
import { categories, products } from "@/data/products";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const query = searchTerm.trim().toLowerCase();
      if (!query) {
        return true;
      }

      return (
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [searchTerm]);

  return (
    <main className="screen-container pb-nav">
      <Header title="MyCart" />

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <section className="section-gap">
        <BannerSlider />
      </section>

      <section className="section-gap">
        <div className="section-title-wrap">
          <h2 className="section-title">Categories</h2>
          <Link className="section-link" href="/categories">
            View All
          </Link>
        </div>
        <CategoryList categories={categories} />
      </section>

      <section className="section-gap">
        <div className="section-title-wrap">
          <h2 className="section-title">
            <FiZap className="me-1" /> New Arrival
          </h2>
          <Link className="section-link" href="/categories">
            View All
          </Link>
        </div>
        <ProductGrid products={filteredProducts} variant="box" />
      </section>
    </main>
  );
}
