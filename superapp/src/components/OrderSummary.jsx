import React from "react";
import "./OrderSummary.css";

const formatINR = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);

export default function OrderSummary({ order, onBack }) {
  if (!order) {
    return (
      <div className="summary-page"><div className="summary-card"><p>No order found.</p><button className="btn" onClick={onBack}>Back to Store</button></div></div>
    );
  }
  const { item, customer } = order;
  return (
    <div className="summary-page">
      <div className="summary-card">
        <div className="brand-row"><div className="brand-logo">W</div><div className="brand-name">WOOD</div></div>
        <h2 className="title">Order Summary</h2>
        <div className="grid">
          <div className="box">
            <div className="image-wrap"><img src={item.image} alt={item.name} /></div>
            <div className="box-body">
              <div className="name">{item.name}</div>
              <div className="price">{formatINR(item.price)}</div>
              {item.description && <div className="desc">{item.description}</div>}
            </div>
          </div>
          <div className="box">
            <h3 className="sub">Customer Details</h3>
            <div className="details">
              <div><strong>Name:</strong> {customer.name}</div>
              <div><strong>Phone:</strong> {customer.phone}</div>
              <div><strong>Address:</strong> {customer.address1}</div>
              {customer.address2 && <div><strong>Address 2:</strong> {customer.address2}</div>}
              <div><strong>City:</strong> {customer.city}</div>
              <div><strong>Postal Code:</strong> {customer.postal}</div>
            </div>
            <div className="row">
              <button className="btn" onClick={onBack}>Back to Store</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}