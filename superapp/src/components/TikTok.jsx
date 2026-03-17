import React, { useState } from "react";
import "./TikTok.css";
import { useNavigate } from "react-router-dom";

// Simple post dataset
const posts = [
  {
    id: "vid1",
    user: "@janetoks",
    caption: "Beauty\nBeautiful NYC timelapse of the skyline as night falls.",
    tags: "Timesquare #NYC #TinyCity",
    song: "Empire State Of Mind",
    likes: 4670,
    comments: 4587,
    shares: 128,
    avatar: "https://i.pravatar.cc/100?img=5",
    video: "https://media.w3.org/2010/05/bunny/trailer.mp4",
    thumb: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=1080&auto=format&fit=crop",
  },
  {
    id: "vid2",
    user: "@wanderlust",
    caption: "Travel\nQuick shots from the beach boardwalk.",
    tags: "#Beach #Travel",
    song: "Ocean Drive",
    likes: 3201,
    comments: 912,
    shares: 74,
    avatar: "https://i.pravatar.cc/100?img=21",
    video: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4",
    thumb: "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1080&auto=format&fit=crop",
  },
  {
    id: "vid3",
    user: "@foodie",
    caption: "Street food\nSizzling dumplings and neon vibes.",
    tags: "#Food #NightMarket",
    song: "Street Lights",
    likes: 9120,
    comments: 1322,
    shares: 201,
    avatar: "https://i.pravatar.cc/100?img=15",
    video: "https://samplelib.com/lib/preview/mp4/sample-15s.mp4",
    thumb: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1080&auto=format&fit=crop",
  },
  {
    id: "vid4",
    user: "@runner",
    caption: "City run\nMorning jog through empty streets.",
    tags: "#Fitness #Run",
    song: "Morning Air",
    likes: 1532,
    comments: 232,
    shares: 19,
    avatar: "https://i.pravatar.cc/100?img=11",
    video: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    thumb: "https://images.unsplash.com/photo-1520975921233-c5ce6728f433?q=80&w=1080&auto=format&fit=crop",
  },
];

export default function TikTok() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [showComments, setShowComments] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const p = posts[index];

  const next = () => setIndex((i) => (i + 1) % posts.length);
  const prev = () => setIndex((i) => (i - 1 + posts.length) % posts.length);

  const [startY, setStartY] = useState(null);
  const [swipeHandled, setSwipeHandled] = useState(false);
  const onTouchStart = (e) => {
    setStartY(e.touches[0].clientY);
    setSwipeHandled(false);
  };
  const onTouchEnd = (e) => {
    const dy = e.changedTouches[0].clientY - (startY ?? 0);
    if (swipeHandled) return;
    if (dy < -60) { next(); setSwipeHandled(true); }
    else if (dy > 60) { prev(); setSwipeHandled(true); }
    setStartY(null);
  };
  const onWheel = (e) => {
    if (Math.abs(e.deltaY) < 20) return;
    e.deltaY > 0 ? next() : prev();
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') next();
    else if (e.key === 'ArrowUp' || e.key === 'PageUp') prev();
  };

  return (
    <div className="ttk">
      <button className="ttk-top-left" aria-label="Profile" onClick={() => navigate('/signup?from=tiktok')}>👤</button>

      {/* Video area */}
      <div className="ttk-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <video
          key={p.id}
          className="ttk-video"
          src={p.video}
          poster={p.thumb}
          autoPlay
          playsInline
          loop
          muted
          preload="metadata"
          crossOrigin="anonymous"
        />
        <div className="ttk-gradient" />

        {/* Right action rail */}
        <div className="ttk-rail">
          <button className="ttk-avatar" onClick={() => setShowProfile(true)}>
            <img src={p.avatar} alt="user avatar" />
            <span className="ttk-plus">+</span>
          </button>
          <button className="ttk-action">
            <span className="ttk-icon">❤</span>
            <span className="ttk-count">{p.likes}</span>
          </button>
          <button className="ttk-action" onClick={() => setShowComments(true)}>
            <span className="ttk-icon">💬</span>
            <span className="ttk-count">{p.comments}</span>
          </button>
          <button className="ttk-action">
            <span className="ttk-icon">↗</span>
            <span className="ttk-count">{p.shares}</span>
          </button>
        </div>

        {/* Bottom caption */}
        <div className="ttk-caption">
          <div className="ttk-user" onClick={() => setShowProfile(true)}>{p.user}</div>
          <div className="ttk-text">
            {p.caption.split("\n").map((l, i) => (
              <div key={i}>{l}</div>
            ))}
            <div className="ttk-tags">{p.tags} · See more</div>
          </div>
          <div className="ttk-song">♪ {p.song}</div>
        </div>
      </div>

      {/* Comments sheet */}
      {showComments && (
        <CommentsSheet
          count={p.comments}
          onClose={() => setShowComments(false)}
        />
      )}

      {/* Profile overlay */}
      {showProfile && <ProfileScreen user={p.user} avatar={p.avatar} onClose={() => setShowProfile(false)} />}

      {/* Floating back nav */}
      <div className="ttk-backbar">
        <button className="ttk-back" onClick={() => navigate("/")}>←</button>
      </div>
    </div>
  );
}

function CommentsSheet({ count = 0, onClose }) {
  const sample = [
    { name: "Jocelyn Jo.", text: "I'm not the only one!", likes: 61 },
    { name: "Wesley Pratt", text: "I've been looking for a video to share.", likes: 96 },
    { name: "Marley", text: "I'm so happy with the way this turned out.", likes: 43 },
  ];
  return (
    <div className="ttk-sheet">
      <div className="ttk-sheet-head">
        <div className="ttk-sheet-title">{count} comments</div>
        <button className="ttk-close" onClick={onClose}>✖</button>
      </div>
      <div className="ttk-sheet-body">
        {sample.map((c, i) => (
          <div key={i} className="ttk-comment">
            <div className="ttk-c-avatar">{c.name[0]}</div>
            <div className="ttk-c-main">
              <div className="ttk-c-row">
                <div className="ttk-c-name">{c.name}</div>
                <div className="ttk-c-time">1d</div>
              </div>
              <div className="ttk-c-text">{c.text}</div>
              <div className="ttk-c-actions">
                <button className="ttk-c-link">Reply</button>
                <button className="ttk-c-link">View replies</button>
              </div>
            </div>
            <div className="ttk-c-like">
              <span>❤</span>
              <span>{c.likes}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="ttk-input">
        <input placeholder="Add comment..." />
        <button>Send</button>
      </div>
    </div>
  );
}

function ProfileScreen({ user, avatar, onClose }) {
  const photos = new Array(6).fill(0).map((_, i) => `https://picsum.photos/seed/t${i}/400/400`);
  return (
    <div className="ttk-profile">
      <div className="ttk-profile-top">
        <button className="ttk-close" onClick={onClose}>✖</button>
      </div>
      <div className="ttk-profile-head">
        <img className="ttk-p-avatar" src={avatar} alt="avatar" />
        <div className="ttk-p-user">{user}</div>
        <div className="ttk-p-bio">Hello and welcome to my city show!</div>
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