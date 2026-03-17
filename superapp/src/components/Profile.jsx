import React from "react";
import "./TikTok.css";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const avatar = "https://i.pravatar.cc/100?img=5";
  const user = "@janetoks";
  const photos = new Array(9).fill(0).map((_, i) => `https://picsum.photos/seed/p${i}/600/600`);

  return (
    <div className="ttk-profile">
      <div className="ttk-profile-top">
        <button className="ttk-back" onClick={() => navigate(-1)}>←</button>
      </div>
      <div className="ttk-profile-head">
        <img className="ttk-p-avatar" src={avatar} alt="avatar" />
        <div className="ttk-p-user">{user}</div>
        <div className="ttk-p-bio">Hello and welcome to my city show! Looking for cities, charms, and travel inspo.</div>
        <a className="ttk-p-link" href="#">https://linktr.ee/janetoks</a>
        <div className="ttk-p-stats">
          <div className="ttk-stat"><div className="num">137</div><div className="lab">Following</div></div>
          <div className="ttk-stat"><div className="num">4.6K</div><div className="lab">Followers</div></div>
          <div className="ttk-stat"><div className="num">38.2M</div><div className="lab">Likes</div></div>
        </div>
        <div className="ttk-p-actions">
          <button className="ttk-follow">Follow</button>
          <button className="ttk-message">Message</button>
        </div>
      </div>
      <div className="ttk-grid">
        {photos.map((src, i) => (
          <img key={i} src={src} alt="grid" />
        ))}
      </div>
    </div>
  );
}