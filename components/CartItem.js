"use client";

import Image from "next/image";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";

export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <article className="cart-item">
      <Image
        src={item.image}
        alt={item.title}
        width={84}
        height={84}
        loading="lazy"
      />

      <div className="cart-item-content">
        <h3>{item.title}</h3>
        <p className="cart-item-price">₹ {item.price.toLocaleString("en-IN")}</p>

        <div className="qty-row">
          <button className="qty-btn" onClick={onDecrease} aria-label="Decrease">
            <FiMinus size={14} />
          </button>
          <span>{item.quantity}</span>
          <button className="qty-btn" onClick={onIncrease} aria-label="Increase">
            <FiPlus size={14} />
          </button>

          <button className="remove-btn" onClick={onRemove} aria-label="Remove item">
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
