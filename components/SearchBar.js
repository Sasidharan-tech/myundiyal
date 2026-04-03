"use client";

import { FiSearch } from "react-icons/fi";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrap">
      <FiSearch className="search-icon" size={18} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="search-input"
        placeholder="Search products or categories"
        aria-label="Search products"
      />
    </div>
  );
}
