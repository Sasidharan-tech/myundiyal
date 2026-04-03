"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiGrid, FiHome, FiShoppingCart, FiUser } from "react-icons/fi";
import { useCart } from "@/components/CartContext";

const navItems = [
  { label: "Home", href: "/", icon: FiHome },
  { label: "Categories", href: "/categories", icon: FiGrid },
  { label: "Cart", href: "/cart", icon: FiShoppingCart },
  { label: "Profile", href: "/profile", icon: FiUser },
];

export default function BottomNavbar() {
  const pathname = usePathname();
  const { cartCount } = useCart();

  return (
    <nav className="bottom-nav" aria-label="Bottom Navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item ${isActive ? "active" : ""}`}
          >
            <span className="nav-icon-wrap">
              <Icon size={20} />
              {item.href === "/cart" && cartCount > 0 ? (
                <span className="cart-pill">{cartCount}</span>
              ) : null}
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
