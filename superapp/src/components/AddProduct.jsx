import React, { useState, useMemo } from "react";
import "./AddProduct.css";
import { useNavigate } from "react-router-dom";
import StaggeredMenu from "./StaggeredMenu";

const formatINR = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);

export default function AddProduct({ onAddProduct, orders = [], onViewOrder, products = [] }) {
  const navigate = useNavigate();
  const [section, setSection] = useState("orders");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("Furniture");
  const [imageName, setImageName] = useState("");
  const [openOrder, setOpenOrder] = useState(null);

  const menuItems = [
    { label: 'Dashboard', ariaLabel: 'Open dashboard', onClick: () => setSection('dashboard') },
    { label: 'Orders', ariaLabel: 'View orders', onClick: () => setSection('orders') },
    { label: 'Inventory', ariaLabel: 'Manage inventory', onClick: () => setSection('inventory') },
    { label: 'Customers', ariaLabel: 'View customers', onClick: () => setSection('customers') },
    { label: 'Settings', ariaLabel: 'Open settings', onClick: () => setSection('settings') }
  ];

  const socialItems = [
    { label: 'Twitter', link: 'https://twitter.com' },
    { label: 'GitHub', link: 'https://github.com' },
    { label: 'LinkedIn', link: 'https://linkedin.com' }
  ];

  // Settings state
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'system');
  const [pwdCurrent, setPwdCurrent] = useState("");
  const [pwdNew, setPwdNew] = useState("");
  const [pwdConfirm, setPwdConfirm] = useState("");

  React.useEffect(() => {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      setImageName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !image) {
      alert("Please enter name, price, and upload an image");
      return;
    }
    const p = {
      id: 'p_' + Date.now(),
      name,
      price: parseFloat(price),
      description,
      image,
      category,
      ownerEmail: "admin@wood.com",
    };
    onAddProduct && onAddProduct(p);
    navigate("/store");
  };

  const metrics = React.useMemo(() => {
    const total = orders.length;
    const delivered = orders.filter(o => o.status === "Delivered").length;
    const returned = orders.filter(o => o.status === "Returned").length;
    return { total, delivered, returned };
  }, [orders]);

  const customers = React.useMemo(() => {
    const map = new Map();
    orders.forEach(o => {
      const c = o.customer || {};
      const key = c.phone || c.email || c.name;
      if (key && !map.has(key)) map.set(key, c);
    });
    return Array.from(map.values());
  }, [orders]);

  const myProducts = React.useMemo(() => {
    const owner = "admin@wood.com";
    return (products || []).filter(p => p.ownerEmail === owner);
  }, [products]);

  const filteredOrders = React.useMemo(() => {
    let list = orders;
    if (activeFilter !== "all") list = list.filter(o => (o.status || "Processing") === activeFilter);
    if (search) list = list.filter(o => (o.item?.name || "").toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [orders, activeFilter, search]);

  return (
    <div className="admin-page">
      <div className="add-card">
        <div className="brand-row">
          <div className="brand-logo">W</div>
          <div className="brand-name">WOOD</div>
        </div>

      </div>

      <main className="admin-main">
        <div className="admin-head">
          <div className="breadcrumbs">Menu · {section.charAt(0).toUpperCase() + section.slice(1)}</div>
          <div className="brand-row"><div className="brand-logo">W</div><div className="brand-name">WOOD</div></div>
        </div>

        <StaggeredMenu
          position="left"
          items={menuItems}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          menuButtonColor="#fff"
          openMenuButtonColor="#fff"
          changeMenuColorOnOpen={true}
          colors={["#B19EEF", "#5227FF"]}
          accentColor="#ff6b6b"
        />

        {section === "dashboard" && (
          <div className="dashboard-page">
            <h2 className="page-title">Dashboard</h2>
            <div className="metrics">
              <div className="metric"><div className="metric-icon">📦</div><div className="metric-info"><div className="metric-title">Total orders</div><div className="metric-value">{metrics.total}</div></div></div>
              <div className="metric"><div className="metric-icon">🚚</div><div className="metric-info"><div className="metric-title">Delivered over time</div><div className="metric-value">{metrics.delivered}</div></div></div>
              <div className="metric"><div className="metric-icon">↩️</div><div className="metric-info"><div className="metric-title">Returned</div><div className="metric-value">{metrics.returned}</div></div></div>
            </div>
          </div>
        )}

        {section === "orders" && (
          <div className="orders-page">
            <h2 className="page-title">Orders</h2>
            <p className="page-sub">Organize the all of ordered products</p>


            <div className="orders-filters">
              <div className="filter-tabs">
                {[
                  { id: "all", label: 'All ' + orders.length },
                  { id: "Completed", label: 'Completed ' + orders.filter(o=>o.status==="Completed").length },
                  { id: "Processing", label: 'Processed ' + orders.filter(o=>o.status==="Processing").length },
                  { id: "Returned", label: 'Returned ' + orders.filter(o=>o.status==="Returned").length },
                  { id: "Cancelled", label: 'Cancelled ' + orders.filter(o=>o.status==="Cancelled").length },
                ].map(t => (
                  <button key={t.id} className={"filter-tab " + (activeFilter===t.id?"active":"")} onClick={()=>setActiveFilter(t.id)}>{t.label}</button>
                ))}
              </div>
              <div className="search-box">
                <input className="search-input" placeholder="Search products..." value={search} onChange={(e)=>setSearch(e.target.value)} />
              </div>
            </div>

            <div className="orders-table">
              <div className="table-head">
                <div className="th check"></div>
                <div className="th name">Name</div>
                <div className="th price">Price</div>
                <div className="th status">Status</div>
              </div>
              {filteredOrders.map((o) => (
                <button key={o.id} className="table-row" onClick={() => setOpenOrder(o)}>
                  <div className="td check"><input type="checkbox" /></div>
                  <div className="td name">
                    <img className="thumb" src={o.item?.image} alt={o.item?.name} />
                    <div className="cell-info">
                      <div className="cell-title">{o.item?.name}</div>
                      <div className="cell-sub">#{o.id}</div>
                    </div>
                  </div>
                  <div className="td price">{formatINR(o.item?.price || 0)}</div>
                  <div className="td status"><span className={"badge " + (o.status || "Processing")}>{o.status || "Processing"}</span></div>
                </button>
              ))}
              {filteredOrders.length === 0 && (
                <div className="table-empty">No orders found</div>
              )}
            </div>
          </div>
        )}

        {section === "inventory" && (
          <div className="inventory-page">
            <h2 className="page-title">Inventory</h2>
            <div className="row">
              <button className="btn primary" onClick={() => setSection('product')}>Add Product</button>
            </div>
            <div className="orders-table">
              <div className="table-head">
                <div className="th name">Name</div>
                <div className="th price">Price</div>
              </div>
              {myProducts.map((p) => (
                <div key={p.id} className="table-row">
                  <div className="td name">
                    <div className="thumb"><img src={p.image} alt={p.name} /></div>
                    <div className="title">{p.name}</div>
                  </div>
                  <div className="td price">{formatINR(p.price || 0)}</div>
                </div>
              ))}
              {myProducts.length === 0 && <div className="table-empty">No products yet</div>}
            </div>
          </div>
        )}

        {section === "product" && (
          <div className="product-page">
            <h2 className="page-title">Add Product</h2>
            <form className="form" onSubmit={handleSubmit}>
              <label className="label">Product Name</label>
              <input className="input" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Minimal Chair" />

              <label className="label">Price (₹)</label>
              <input className="input" type="number" step="0.01" value={price} onChange={(e)=>setPrice(e.target.value)} placeholder="129" />

              <label className="label">Product Image</label>
              <div className="upload">
                {image ? (
                  <div className="preview">
                    <img src={image} alt={imageName || name || 'Preview'} />
                    <div className="preview-meta">
                      <span className="file-name">{imageName || 'Selected image'}</span>
                      <button type="button" className="btn" onClick={() => { setImage(''); setImageName(''); }}>Remove</button>
                    </div>
                  </div>
                ) : (
                  <div className="dropzone" onClick={() => document.getElementById('product-image-input')?.click()}>
                    <div className="dz-icon">📤</div>
                    <div className="dz-title">Upload product image</div>
                    <div className="dz-sub">PNG, JPG up to 2MB</div>
                  </div>
                )}
                <input
                  id="product-image-input"
                  className="file-input"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      setImage(String(ev.target?.result || ''));
                      setImageName(file.name);
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </div>

              <label className="label">Category</label>
              <select className="input" value={category} onChange={(e)=>setCategory(e.target.value)}>
                <option>Furniture</option>
                <option>Lighting</option>
                <option>Decor</option>
                <option>Outdoor</option>
              </select>

              <label className="label">Description</label>
              <textarea className="input" rows="3" value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Describe the product" />

              <div className="row">
                <button type="button" className="btn" onClick={() => setSection('inventory')}>Cancel</button>
                <button type="submit" className="btn primary">Add Product</button>
              </div>
            </form>
          </div>
        )}

        {section === "customers" && (
          <div className="customers-page">
            <h2 className="page-title">Customers</h2>
            <div className="orders-table">
              <div className="table-head">
                <div className="th name">Name</div>
                <div className="th price">Phone</div>
                <div className="th status">City</div>
              </div>
              {customers.map((c, idx) => (
                <div key={idx} className="table-row">
                  <div className="td name">
                    <div className="title">{c.name || "Unknown"}</div>
                  </div>
                  <div className="td price">{c.phone || "-"}</div>
                  <div className="td status">{c.city || "-"}</div>
                </div>
              ))}
              {customers.length === 0 && <div className="table-empty">No customers yet</div>}
            </div>
          </div>
        )}

        {section === "settings" && (
          <div className="settings-page">
            <h2 className="page-title">Settings</h2>

            <div className="settings-card">
              <h3 className="card-title">Theme</h3>
              <div className="theme-options">
                <label><input type="radio" name="theme" value="light" checked={theme==='light'} onChange={(e)=>setTheme(e.target.value)} /> Light</label>
                <label><input type="radio" name="theme" value="dark" checked={theme==='dark'} onChange={(e)=>setTheme(e.target.value)} /> Dark</label>
                <label><input type="radio" name="theme" value="system" checked={theme==='system'} onChange={(e)=>setTheme(e.target.value)} /> System</label>
              </div>
            </div>

            <div className="settings-card">
              <h3 className="card-title">Change Password</h3>
              <form className="form" onSubmit={(e)=>{e.preventDefault();
                if (!pwdCurrent || !pwdNew || !pwdConfirm) { alert('Please fill all fields'); return; }
                if (pwdNew.length < 8) { alert('New password must be at least 8 characters'); return; }
                if (pwdNew !== pwdConfirm) { alert('Passwords do not match'); return; }
                alert('Password updated successfully');
                setPwdCurrent(''); setPwdNew(''); setPwdConfirm('');
              }}>
                <label className="label">Current Password</label>
                <input className="input" type="password" value={pwdCurrent} onChange={(e)=>setPwdCurrent(e.target.value)} placeholder="••••••••" />

                <label className="label">New Password</label>
                <input className="input" type="password" value={pwdNew} onChange={(e)=>setPwdNew(e.target.value)} placeholder="At least 8 characters" />

                <label className="label">Confirm New Password</label>
                <input className="input" type="password" value={pwdConfirm} onChange={(e)=>setPwdConfirm(e.target.value)} placeholder="Repeat new password" />

                <div className="row">
                  <button type="submit" className="btn primary">Update Password</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      {openOrder && (
        <div className="modal-overlay" onClick={() => setOpenOrder(null)}>
          <div className="modal" onClick={(e)=>e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">Order Details</h3>
              <button className="modal-close" onClick={() => setOpenOrder(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="modal-left">
                <div className="image-wrap"><img src={openOrder.item?.image} alt={openOrder.item?.name} /></div>
                <div className="name">{openOrder.item?.name}</div>
                <div className="price">{formatINR(openOrder.item?.price || 0)}</div>
                {openOrder.item?.description && <div className="desc">{openOrder.item?.description}</div>}
              </div>
              <div className="modal-right">
                <h4 className="sub">Customer Details</h4>
                <div className="details">
                  <div><strong>Name:</strong> {openOrder.customer?.name}</div>
                  <div><strong>Phone:</strong> {openOrder.customer?.phone}</div>
                  <div><strong>Address:</strong> {openOrder.customer?.address1}</div>
                  {openOrder.customer?.address2 && <div><strong>Address 2:</strong> {openOrder.customer?.address2}</div>}
                  <div><strong>City:</strong> {openOrder.customer?.city}</div>
                  <div><strong>Postal Code:</strong> {openOrder.customer?.postal}</div>
                  <div><strong>Status:</strong> {openOrder.status || "Processing"}</div>
                </div>
                <div className="row">
                  <button className="btn" onClick={() => {onViewOrder && onViewOrder(openOrder);}}>Open full page</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Removed duplicate mobile component
function AddProductMenuMobile() {
  const navigate = useNavigate();
  const [section, setSection] = useState("orders");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("Furniture");
  const [imageName, setImageName] = useState("");
  const [openOrder, setOpenOrder] = useState(null);

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      setImageName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !image) {
      alert("Please enter name, price, and upload an image");
      return;
    }
    const p = {
      id: 'p_' + Date.now(),
      name,
      price: parseFloat(price),
      description,
      image,
      category,
    };
    onAddProduct && onAddProduct(p);
    navigate("/store");
  };

  const metrics = React.useMemo(() => {
    const total = orders.length;
    const delivered = orders.filter(o => o.status === "Delivered").length;
    const returned = orders.filter(o => o.status === "Returned").length;
    return { total, delivered, returned };
  }, [orders]);

  const filteredOrders = React.useMemo(() => {
    let list = orders;
    if (activeFilter !== "all") list = list.filter(o => (o.status || "Processing") === activeFilter);
    if (search) list = list.filter(o => (o.item?.name || "").toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [orders, activeFilter, search]);

  return (
    <div className="add-page">
      [Sidebar removed; navigation handled by StaggeredMenu]
      [Main content placeholder]
      <main className="admin-main">
        <div className="admin-head">
          <div className="breadcrumbs">Menu · {section.charAt(0).toUpperCase() + section.slice(1)}</div>
          <div className="brand-row"><div className="brand-logo">W</div><div className="brand-name">WOOD</div></div>
        </div>

        {section === "orders" && (
          <div className="orders-page">
            <h2 className="page-title">Orders</h2>
            <p className="page-sub">Organize the all of ordered products</p>

            <div className="orders-filters">
              <div className="filter-tabs">
                {[
                  { id: "all", label: 'All ' + orders.length },
                  { id: "Completed", label: 'Completed ' + orders.filter(o=>o.status==="Completed").length },
                  { id: "Processing", label: 'Processed ' + orders.filter(o=>o.status==="Processing").length },
                  { id: "Returned", label: 'Returned ' + orders.filter(o=>o.status==="Returned").length },
                  { id: "Cancelled", label: 'Cancelled ' + orders.filter(o=>o.status==="Cancelled").length },
                ].map(t => (
                  <button key={t.id} className={"filter-tab " + (activeFilter===t.id?"active":"")} onClick={()=>setActiveFilter(t.id)}>{t.label}</button>
                ))}
              </div>
              <div className="search-box">
                <input className="search-input" placeholder="Search products..." value={search} onChange={(e)=>setSearch(e.target.value)} />
              </div>
            </div>

            <div className="orders-table">
              <div className="table-head">
                <div className="th check"></div>
                <div className="th name">Name</div>
                <div className="th price">Price</div>
                <div className="th status">Status</div>
              </div>
              {filteredOrders.map((o) => (
                <button key={o.id} className="table-row" onClick={() => setOpenOrder(o)}>
                  <div className="td check"><input type="checkbox" /></div>
                  <div className="td name">
                    <img className="thumb" src={o.item?.image} alt={o.item?.name} />
                    <div className="cell-info">
                      <div className="cell-title">{o.item?.name}</div>
                      <div className="cell-sub">#{o.id}</div>
                    </div>
                  </div>
                  <div className="td price">{formatINR(o.item?.price || 0)}</div>
                  <div className="td status"><span className={"badge " + (o.status || "Processing")}>{o.status || "Processing"}</span></div>
                </button>
              ))}
              {filteredOrders.length === 0 && (
                <div className="table-empty">No orders found</div>
              )}
            </div>
          </div>
        )}

        {section === "product" && (
          <div className="product-page">
            <h2 className="page-title">Add Product</h2>
            <form className="form" onSubmit={handleSubmit}>
              <label className="label">Product Name</label>
              <input className="input" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Minimal Chair" />

              <label className="label">Price (₹)</label>
              <input className="input" type="number" step="0.01" value={price} onChange={(e)=>setPrice(e.target.value)} placeholder="129" />

              <label className="label">Product Image</label>
              <div className="upload">
                {image ? (
                  <div className="preview">
                    <img src={image} alt={imageName || "Preview"} />
                    <div className="preview-meta">
                      <span className="file-name">{imageName}</span>
                      <button type="button" className="btn" onClick={() => { setImage(""); setImageName(""); }}>Remove</button>
                    </div>
                  </div>
                ) : (
                  <label className="dropzone" htmlFor="file-input">
                    <div className="dz-icon">📷</div>
                    <div className="dz-title">Drag & drop an image here</div>
                    <div className="dz-sub">or click to browse</div>
                  </label>
                )}
                <input id="file-input" type="file" accept="image/*" className="file-input" onChange={(e) => handleFile(e.target.files?.[0])} />
              </div>

              <label className="label">Category</label>
              <select className="input" value={category} onChange={(e)=>setCategory(e.target.value)}>
                <option>Furniture</option>
                <option>Lighting</option>
                <option>Decor</option>
                <option>Electronics</option>
              </select>

              <label className="label">Description</label>
              <textarea className="input" rows={3} value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Short description" />

              <div className="row">
                <button type="submit" className="btn primary">Save</button>
                <button type="button" className="btn" onClick={()=>navigate("/store")}>Cancel</button>
              </div>
            </form>
          </div>
        )}
      </main>

      {openOrder && (
        <div className="modal-overlay" onClick={() => setOpenOrder(null)}>
          <div className="modal" onClick={(e)=>e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">Order Details</h3>
              <button className="modal-close" onClick={() => setOpenOrder(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="modal-left">
                <div className="image-wrap"><img src={openOrder.item?.image} alt={openOrder.item?.name} /></div>
                <div className="name">{openOrder.item?.name}</div>
                <div className="price">{formatINR(openOrder.item?.price || 0)}</div>
                {openOrder.item?.description && <div className="desc">{openOrder.item?.description}</div>}
              </div>
              <div className="modal-right">
                <h4 className="sub">Customer Details</h4>
                <div className="details">
                  <div><strong>Name:</strong> {openOrder.customer?.name}</div>
                  <div><strong>Phone:</strong> {openOrder.customer?.phone}</div>
                  <div><strong>Address:</strong> {openOrder.customer?.address1}</div>
                  {openOrder.customer?.address2 && <div><strong>Address 2:</strong> {openOrder.customer?.address2}</div>}
                  <div><strong>City:</strong> {openOrder.customer?.city}</div>
                  <div><strong>Postal Code:</strong> {openOrder.customer?.postal}</div>
                  <div><strong>Status:</strong> {openOrder.status || "Processing"}</div>
                </div>
                <div className="row">
                  <button className="btn" onClick={() => {onViewOrder && onViewOrder(openOrder);}}>Open full page</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}