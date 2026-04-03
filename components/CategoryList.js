"use client";

import Link from "next/link";

import {
  FaBottleWater,
  FaBolt,
  FaCartShopping,
  FaCouch,
  FaFireFlameCurved,
} from "react-icons/fa6";

const categoryIcons = {
  electronics: <FaBolt size={24} />,
  furniture: <FaCouch size={24} />,
  grocery: <FaCartShopping size={24} />,
  crackers: <FaFireFlameCurved size={24} />,
  copper: <FaBottleWater size={24} />,
};

export default function CategoryList({ categories, selectedCategory }) {
  return (
    <div className="category-row" role="list">
      {categories.map((category) => {
        const isActive = selectedCategory === category.id;

        return (
          <Link
            key={category.id}
            href={`/categories?category=${category.id}`}
            className={`category-card${isActive ? " active" : ""}`}
            role="listitem"
            aria-current={isActive ? "true" : undefined}
          >
            <div className="category-icon">{categoryIcons[category.icon]}</div>
            <p>{category.label}</p>
          </Link>
        );
      })}
    </div>
  );
}
