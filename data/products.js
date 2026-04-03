export const categories = [
  { id: "electronics", label: "Electronics", icon: "electronics" },
  { id: "furniture", label: "Furniture", icon: "furniture" },
  { id: "grocery", label: "Grocery", icon: "grocery" },
  { id: "crackers", label: "Crackers", icon: "crackers" },
  { id: "copper", label: "Copper Items", icon: "copper" },
];

export const banners = [
  {
    id: "diwali",
    title: "Diwali Scheme",
    subtitle: "Bright deals on smart home and decor.",
    cta: "Explore Now",
    href: "/categories?category=electronics",
    image: "/images/banners/Diwali_Scheme.png",
    theme: "diwali",
  },
  {
    id: "pongal",
    title: "Pongal Scheme",
    subtitle: "Seasonal savings on kitchen essentials.",
    cta: "Explore Now",
    href: "/categories?category=grocery",
    image: "/images/banners/Pongal_Scheme.png",
    theme: "pongal",
  },
  {
    id: "combo",
    title: "Pongal + Diwali Offer",
    subtitle: "Festival mega combo at special prices.",
    cta: "Explore Now",
    href: "/categories",
    image: "/images/banners/Festival_Scheme_banner.png",
    theme: "combo",
  },
];

export const products = [
  {
    id: "tv-32-led",
    title: "32 Inch LED TV",
    description: "32-Inch Full HD LED TV with streaming apps.",
    price: 13000,
    originalPrice: 13500,
    image: "/images/products/tv.svg",
    category: "Electronics",
  },
  {
    id: "smart-fridge",
    title: "Smart Refrigerator",
    description: "Energy efficient dual-door refrigerator.",
    price: 28500,
    originalPrice: 31900,
    image: "/images/products/fridge.svg",
    category: "Electronics",
  },
  {
    id: "royal-sofa",
    title: "Royal Sofa Set",
    description: "Comfortable 3+1+1 fabric sofa arrangement.",
    price: 43999,
    originalPrice: 47999,
    image: "/images/products/sofa.svg",
    category: "Furniture",
  },
  {
    id: "copper-pot",
    title: "Traditional Copper Pot",
    description: "Hand-finished copper pot for festive cooking.",
    price: 1999,
    originalPrice: 2499,
    image: "/images/products/copper.svg",
    category: "Copper Items",
  },
  {
    id: "grocery-box",
    title: "Festival Grocery Box",
    description: "Essentials combo with rice, dal, oil and sweets.",
    price: 2999,
    originalPrice: 3499,
    image: "/images/products/grocery.svg",
    category: "Grocery",
  },
  {
    id: "cracker-kit",
    title: "Celebration Cracker Kit",
    description: "Family safe festive cracker gift pack.",
    price: 1499,
    originalPrice: 1799,
    image: "/images/products/crackers.svg",
    category: "Crackers",
  },
];

export const getProductById = (id) => products.find((item) => item.id === id);
