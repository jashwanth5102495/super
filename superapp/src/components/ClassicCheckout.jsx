import React, { useState } from "react";

const formatINR = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);

export default function ClassicCheckout({ item, onPlaceOrder, onBack }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");

  if (!item) {
    return (
      <div style={{ padding: 24 }}>
        <p>No item selected for checkout.</p>
        <button onClick={onBack} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd", background: "#fff", cursor: "pointer" }}>Back</button>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    const customer = { name, phone, address1, address2, city, postal };
    const order = { id: `o_${Date.now()}`, item, customer, status: "Processing" };
    onPlaceOrder(order);
  };

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: "0 auto" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>Checkout</h2>
        <button onClick={onBack} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd", background: "#fff", cursor: "pointer" }}>Back to Store</button>
      </header>

      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ border: "1px solid #eee", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", background: "#f6f6f6" }}>
            <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ padding: 12 }}>
            <h3 style={{ margin: 0 }}>{item.name}</h3>
            <p style={{ margin: "6px 0", color: "#555" }}>{item.description}</p>
            <strong>{formatINR(item.price)}</strong>
          </div>
        </div>

        <div style={{ border: "1px solid #eee", borderRadius: 12, background: "#fff", padding: 12 }}>
          <h3 style={{ marginTop: 0 }}>Shipping</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Full name" style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd" }} />
            <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Phone" style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd" }} />
            <input value={address1} onChange={(e)=>setAddress1(e.target.value)} placeholder="Address line 1" style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd", gridColumn: "1 / -1" }} />
            <input value={address2} onChange={(e)=>setAddress2(e.target.value)} placeholder="Address line 2" style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd", gridColumn: "1 / -1" }} />
            <input value={city} onChange={(e)=>setCity(e.target.value)} placeholder="City" style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd" }} />
            <input value={postal} onChange={(e)=>setPostal(e.target.value)} placeholder="Postal code" style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd" }} />
          </div>

          <h3>Payment</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <input placeholder="Card number" style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd", gridColumn: "1 / -1" }} />
            <input placeholder="Expiry (MM/YY)" style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd" }} />
            <input placeholder="CVV" style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd" }} />
          </div>

          <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
            <button onClick={handlePlaceOrder} style={{ padding: "10px 12px", borderRadius: 8, border: "none", background: "#ff9900", color: "#111", fontWeight: 700, cursor: "pointer" }}>
              Place your order
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}