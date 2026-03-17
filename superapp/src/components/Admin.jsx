import React, { useEffect, useState } from "react";
import "./Admin.css";
import { useNavigate } from "react-router-dom";

export default function Admin({ products = [], orders = [] }) {
  const navigate = useNavigate();
  const [tab, setTab] = useState("twitter");
  const [twits, setTwits] = useState([]);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const t = JSON.parse(localStorage.getItem("twits") || "[]");
    setTwits(t);
    const v = JSON.parse(localStorage.getItem("uploadedVideos") || "[]");
    setVideos(v);
  }, []);

  const deleteVideo = (id) => {
    setVideos((prev) => {
      const next = prev.filter((v) => v.id !== id);
      localStorage.setItem("uploadedVideos", JSON.stringify(next));
      const removed = prev.find((v) => v.id === id);
      if (removed && removed.videoUrl && removed.videoUrl.startsWith("blob:")) {
        try { URL.revokeObjectURL(removed.videoUrl); } catch (e) {}
      }
      return next;
    });
  };

  return (
    <div className="admin">
      <aside className="admin-side">
        <div className="admin-brand" onClick={() => navigate("/")}>SuperApp</div>
        <nav className="admin-tabs">
          <button className={tab === "twitter" ? "active" : ""} onClick={() => setTab("twitter")}>Twitter</button>
          <button className={tab === "tiktok" ? "active" : ""} onClick={() => setTab("tiktok")}>TikTok</button>
          <button className={tab === "store" ? "active" : ""} onClick={() => setTab("store")}>Store</button>
        </nav>
      </aside>

      <main className="admin-main">
        {tab === "twitter" && (
          <section>
            <h2>Twits</h2>
            {twits.length === 0 ? (
              <div className="admin-empty">No twits found. Ask students to post.</div>
            ) : (
              <div className="admin-list">
                {twits.map((t) => (
                  <div key={t.id} className="admin-card">
                    <div className="admin-row">
                      <div className="admin-title">{t.name}</div>
                      <div className="admin-sub">{t.handle || "@student"} · {t.time || "now"}</div>
                    </div>
                    <div className="admin-text">{t.text}</div>
                    {t.media && <img className="admin-media" src={t.media} alt="media" />}
                    {t.replies && t.replies.length > 0 && (
                      <div className="admin-replies">
                        {t.replies.map((r) => (
                          <div key={r.id} className="admin-reply">
                            <div className="admin-reply-name">{r.name}</div>
                            <div className="admin-reply-text">{r.text}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {tab === "tiktok" && (
          <section>
            <h2>TikTok Uploads</h2>
            {videos.length === 0 ? (
              <div className="admin-empty">No videos uploaded yet. Use Upload.</div>
            ) : (
              <div className="admin-list">
                {videos.map((v) => (
                  <div key={v.id} className="admin-card">
                    <div className="admin-row">
                      <div className="admin-title">{v.caption || "Untitled"}</div>
                      <div className="admin-actions">
                        <button className="admin-btn" onClick={() => deleteVideo(v.id)}>Delete</button>
                      </div>
                    </div>
                    <div className="admin-video-wrap">
                      {v.videoUrl ? (
                        <video src={v.videoUrl} controls playsInline className="admin-video" />
                      ) : (
                        <div className="admin-note">No playable preview.</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {tab === "store" && (
          <section className="admin-store">
            <h2>Store Overview</h2>
            <div className="admin-split">
              <div>
                <h3>Products ({products.length})</h3>
                {products.length === 0 ? (
                  <div className="admin-empty">No products.</div>
                ) : (
                  <ul className="admin-table">
                    {products.map((p) => (
                      <li key={p.id}>
                        <img src={p.image} alt={p.name} />
                        <div>
                          <div className="row-title">{p.name}</div>
                          <div className="row-sub">₹{p.price}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div>
                <h3>Orders ({orders.length})</h3>
                {orders.length === 0 ? (
                  <div className="admin-empty">No orders placed.</div>
                ) : (
                  <ul className="admin-table">
                    {orders.map((o, idx) => (
                      <li key={idx}>
                        <div>
                          <div className="row-title">{o.item?.name || o.items?.[0]?.name || "Order"}</div>
                          <div className="row-sub">Status: {o.status}</div>
                        </div>
                        <div className="row-sub">Total: ₹{o.total || o.item?.price || o.items?.[0]?.price || 0}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}