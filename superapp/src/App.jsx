import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import TimedCards from "./components/TimedCards";
import Store from "./components/Store";
import ClassicCheckout from "./components/ClassicCheckout";
import SignUp from "./components/SignUp";
import AddProduct from "./components/AddProduct";
import OrderSummary from "./components/OrderSummary";
import TikTok from "./components/TikTok";
import Profile from "./components/Profile";
import ReelsUpload from "./components/ReelsUpload";
import Twitter from "./components/Twitter";
import Admin from "./components/Admin";

const initialProducts = [
  {
    id: "p1",
    name: "Minimal Chair",
    price: 129.0,
    description: "Comfortable, modern design in ash wood.",
    image: "https://picsum.photos/seed/chair/640/480",
  },
  {
    id: "p2",
    name: "Smart Lamp",
    price: 59.0,
    description: "Warm light with app control.",
    image: "https://picsum.photos/seed/lamp/640/480",
  },
  {
    id: "p3",
    name: "Cozy Blanket",
    price: 39.0,
    description: "Soft throw blanket for couch and bed.",
    image: "https://picsum.photos/seed/blanket/640/480",
  },
  {
    id: "p4",
    name: "Wireless Earbuds",
    price: 79.0,
    description: "Noise isolation, long battery.",
    image: "https://picsum.photos/seed/earbuds/640/480",
  },
];

function App() {
  const navigate = useNavigate();
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [checkoutItem, setCheckoutItem] = useState(null);
  const [order, setOrder] = useState(null);
  const [orders, setOrders] = useState([]); // record all orders

  const cartCount = cart.length;

  const handleDiscover = (activeCard) => {
    if (activeCard?.title === "Store") {
      navigate("/store");
    } else if (activeCard?.title === "TikTok") {
      navigate("/tiktok");
    } else if (activeCard?.title === "Twitter") {
      navigate("/twitter");
    }
  };

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const handleBuyNow = (product) => {
    setCheckoutItem(product);
    navigate("/checkout");
  };

  const addProduct = (p) => {
    setProducts((prev) => [p, ...prev]);
  };

  const placeOrder = (newOrder) => {
    const withStatus = { ...newOrder, status: newOrder.status || "Processing" };
    setOrder(withStatus);
    setOrders((prev) => [withStatus, ...prev]);
    setCheckoutItem(null);
    navigate("/order");
  };

  const viewOrder = (ord) => {
    setOrder(ord);
    navigate("/order");
  };

  return (
    <Routes>
      <Route
        path="/"
        element={<TimedCards cards={[
          { id: 1, title: "Store", subtitle: "Retail · Shopping", image: "/store.png" },
          { id: 2, title: "TikTok", subtitle: "Social · Short Video", image: "/tiktok.png" },
          { id: 3, title: "Twitter", subtitle: "Social · Microblogging", image: "/twitter.png" },
        ]} interval={4} onDiscover={handleDiscover} />}
      />
      <Route
        path="/store"
        element={
          <Store
            products={products}
            orders={orders}
            cartCount={cartCount}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onViewOrder={viewOrder}
          />
        }
      />
      <Route
        path="/checkout"
        element={<ClassicCheckout item={checkoutItem} onPlaceOrder={placeOrder} onBack={() => navigate("/store")} />}
      />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/products/new" element={<AddProduct onAddProduct={addProduct} orders={orders} products={products} onViewOrder={viewOrder} />} />
      <Route path="/new" element={<AddProduct onAddProduct={addProduct} orders={orders} products={products} onViewOrder={viewOrder} />} />
      <Route path="/order" element={<OrderSummary order={order} onBack={() => navigate("/store")} />} />
      <Route path="/tiktok" element={<TikTok />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/upload" element={<ReelsUpload />} />
      <Route path="/twitter" element={<Twitter />} />
      <Route path="/admin" element={<Admin products={products} orders={orders} />} />
    </Routes>
  );
}

export default App;
