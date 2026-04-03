import CategoryList from "@/components/CategoryList";
import ProductGrid from "@/components/ProductGrid";
import { categories, products } from "@/data/products";

export default async function CategoriesPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const selectedCategory =
    typeof resolvedSearchParams?.category === "string"
      ? resolvedSearchParams.category
      : "";

  const selectedCategoryLabel = categories.find(
    (item) => item.id === selectedCategory
  )?.label;

  const filteredProducts = selectedCategoryLabel
    ? products.filter((item) => item.category === selectedCategoryLabel)
    : products;

  return (
    <main className="screen-container pb-nav">
      <header className="page-title-row">
        <h1>Categories</h1>
      </header>

      <section className="section-gap">
        <CategoryList
          categories={categories}
          selectedCategory={selectedCategory}
        />
      </section>

      <section className="section-gap">
        <h2 className="section-title">
          {selectedCategoryLabel ? `${selectedCategoryLabel} Products` : "All Products"}
        </h2>
        <ProductGrid products={filteredProducts} />
      </section>
    </main>
  );
}
