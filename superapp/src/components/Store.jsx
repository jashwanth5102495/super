import React, { useState } from "react";
import "./Store.css";
import StarBorder from "./StarBorder";
import "./StarBorder.css";
import { useNavigate } from "react-router-dom";

const services = [
  { id: "s1", name: "Furniture Assembly", price: 25.0, image: "https://picsum.photos/seed/assembly/640/480" },
  { id: "s2", name: "Home Delivery", price: 10.0, image: "https://picsum.photos/seed/delivery/640/480" },
  { id: "s3", name: "Interior Design", price: 49.0, image: "https://picsum.photos/seed/design/640/480" },
];

const formatINR = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);

export default function Store({ products = [], orders = [], cartCount = 0, onAddToCart, onBuyNow, onViewOrder }) {
  const [filter, setFilter] = useState("products");
  const navigate = useNavigate();
  const list = filter === "products" ? products : filter === "services" ? services : orders;

  return (
    <div className="store">
      {/* Header without back button */}
      <div className="store-top">
        <div className="brand">
          <div className="brand-logo">W</div>
          <div className="brand-name">WOOD</div>
        </div>
      </div>

      {/* Search */}
      <div className="search-bar">
        <input className="search-input" placeholder="Search here" />
        {/* StarBorder-styled purple plus pill */}
        <StarBorder
          as="button"
          className="plus-pill"
          color="cyan"
          speed="5s"
          aria-label="New"
          onClick={() => navigate("/signup")}
        >
          <div className="pill-left">
            <span className="pill-icon">+</span>
            <span className="pill-label">New</span>
          </div>
          <span className="pill-divider" />
          <span className="pill-caret">▾</span>
        </StarBorder>
      </div>

      {/* Filters */}
      <div className="filter-row">
        <button className={`chip ${filter === "products" ? "chip-active" : ""}`} onClick={() => setFilter("products")}>Products</button>
        <button className={`chip ${filter === "services" ? "chip-active" : ""}`} onClick={() => setFilter("services")}>Services</button>
        <button className={`chip ${filter === "orders" ? "chip-active" : ""}`} onClick={() => setFilter("orders")}>Orders</button>
      </div>

      {/* Section heading */}
      <div className="section-head">
        <div className="section-title">Popular {filter}</div>
        {filter === "orders" ? (
          <div className="section-link">{orders.length} orders</div>
        ) : (
          <div className="section-link">See all →</div>
        )}
      </div>

      {/* Grid */}
      <div className="product-grid">
        {list.map((p, i) => (
          <div key={p.id} className="product-card">
            <div className="image-wrap">
              <img src={filter === "orders" ? p.item?.image : p.image} alt={filter === "orders" ? p.item?.name : p.name} />
              {i === 0 && filter !== "orders" && <span className="badge">5% off</span>}
            </div>
            <div className="card-body">
              {filter === "orders" ? (
                <>
                  <div className="name">{p.item?.name}</div>
                  <div className="row">
                    <div className="price">{formatINR(p.item?.price || 0)}</div>
                    <div className="meta">{p.customer?.name} · {p.customer?.city}</div>
                  </div>
                  <div className="actions">
                    <button className="btn-cart" onClick={() => onViewOrder && onViewOrder(p)}>View</button>
                  </div>
                </>
              ) : (
                <>
                  <div className="name">{p.name}</div>
                  <div className="row">
                    <div className="price">{formatINR(p.price)}</div>
                    <div className="meta"><span className="star">★</span> 5.0</div>
                  </div>
                  <div className="actions">
                    <button className="btn-buy" onClick={() => onBuyNow && onBuyNow(p)}>{filter === "products" ? "Buy" : "Book"}</button>
                    <button className="btn-cart" onClick={() => onAddToCart && onAddToCart(p)}>Add</button>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
        {list.length === 0 && (
          <div className="product-card" style={{ padding: 16, textAlign: "center" }}>
            {filter === "orders" ? "No orders yet" : "No items"}
          </div>
        )}
      </div>

      {/* Floating bottom nav (glassmorphic) */}
      <div className="store-nav">
        <div className="nav-pill">Home</div>
        <div className="nav-icon">🛍️</div>
        <div className="nav-icon">🛒 {cartCount}</div>
        <div className="nav-icon">👤</div>
      </div>
    </div>
  );
}