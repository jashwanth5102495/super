import React, { useEffect, useState } from "react";
import "./Twitter.css";
import { useNavigate } from "react-router-dom";

export default function Twitter() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("forYou"); // forYou
  const [composeOpen, setComposeOpen] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [twitText, setTwitText] = useState("");
  const [uploadImage, setUploadImage] = useState(null);
  const [uploadPreview, setUploadPreview] = useState("");
  const [replyOpenId, setReplyOpenId] = useState(null);
  const [replyName, setReplyName] = useState("");
  const [replyText, setReplyText] = useState("");
  const [tweets, setTweets] = useState([
    {
      id: "t1",
      name: "bea",
      handle: "@oyasumiiii08",
      time: "7h",
      text: "i was going through old clips on my switch and found this gem",
      likes: 8000,
      comments: 6700,
      shares: 57500,
      views: "11M",
      media: "https://images.unsplash.com/photo-1520975921233-c5ce6728f433?q=80&w=1080&auto=format&fit=crop",
      replies: [],
    },
    {
      id: "t2",
      name: "TIME",
      handle: "@TIME",
      time: "11h",
      text: "As we build a transformational technology, we need to ensure fundamental values...",
      likes: 17800,
      comments: 376,
      shares: 78,
      views: "162",
      media: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1080&auto=format&fit=crop",
      replies: [],
    },
  ]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("twits");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) {
          setTweets(parsed);
        } else {
          localStorage.setItem("twits", JSON.stringify(tweets));
        }
      } catch {}
    } else {
      localStorage.setItem("twits", JSON.stringify(tweets));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist to localStorage when tweets change
  useEffect(() => {
    try { localStorage.setItem("twits", JSON.stringify(tweets)); } catch {}
  }, [tweets]);

  const onSelectImage = (file) => {
    if (!file) return;
    setUploadImage(file);
    const url = URL.createObjectURL(file);
    setUploadPreview(url);
  };

  const cancelCompose = () => {
    if (uploadPreview) URL.revokeObjectURL(uploadPreview);
    setComposeOpen(false);
    setStudentName("");
    setTwitText("");
    setUploadImage(null);
    setUploadPreview("");
  };

  const postTwit = () => {
    if (!studentName.trim() || !twitText.trim()) {
      alert("Please enter student name and a twit message.");
      return;
    }
    const newTwit = {
      id: "tw_" + Date.now(),
      name: studentName.trim(),
      handle: "@student",
      time: "now",
      text: twitText.trim(),
      likes: 0,
      comments: 0,
      shares: 0,
      views: "0",
      media: uploadPreview || "",
      replies: [],
    };
    setTweets((prev) => [newTwit, ...prev]);
    if (uploadPreview) URL.revokeObjectURL(uploadPreview);
    setComposeOpen(false);
    setStudentName("");
    setTwitText("");
    setUploadImage(null);
    setUploadPreview("");
  };

  const postReply = (tweetId) => {
    if (!replyName.trim() || !replyText.trim()) {
      alert("Please enter student name and a reply message.");
      return;
    }
    setTweets((prev) => prev.map((t) => {
      if (t.id !== tweetId) return t;
      const newReply = {
        id: "rp_" + Date.now(),
        name: replyName.trim(),
        text: replyText.trim(),
        time: "now",
      };
      return {
        ...t,
        comments: (t.comments || 0) + 1,
        replies: [...(t.replies || []), newReply],
      };
    }));
    setReplyOpenId(null);
    setReplyName("");
    setReplyText("");
  };

  return (
    <div className="tw">
      <header className="tw-head">
        <button className="tw-back" onClick={() => navigate(-1)} aria-label="Back">←</button>
        <div className="tw-seg">
          <button className={tab === "forYou" ? "active" : ""} onClick={() => setTab("forYou")}>For you</button>
          <button className="tw-post-tab" onClick={() => setComposeOpen(true)} aria-label="Post">＋ Post</button>
        </div>
        <button className="tw-refresh" aria-label="Refresh">⟳</button>
      </header>

      <main className="tw-main">
        {/* Always show feed; bottom nav removed */}
        <div className="tw-feed">
          {tweets.map((t) => (
            <article key={t.id} className="tw-card">
              <div className="tw-row">
                <img className="tw-avatar" src={`https://i.pravatar.cc/100?u=${t.name}`} alt="avatar" />
                <div className="tw-meta">
                  <div className="tw-name">{t.name} <span className="tw-handle">{t.handle}</span> · <span className="tw-time">{t.time}</span></div>
                  <div className="tw-text">{t.text}</div>
                  {t.media && <img className="tw-media" src={t.media} alt="media" />}
                  <div className="tw-actions">
                    <button onClick={() => setReplyOpenId(replyOpenId === t.id ? null : t.id)}>💬 {t.comments}</button>
                    <button>↻ {t.shares}</button>
                    <button>❤ {t.likes}</button>
                    <button>👁 {t.views}</button>
                  </div>
                  {t.replies && t.replies.length > 0 && (
                    <div className="tw-replies">
                      {t.replies.map((r) => (
                        <div key={r.id} className="tw-reply">
                          <img className="tw-avatar small" src={`https://i.pravatar.cc/80?u=${r.name}`} alt="avatar" />
                          <div>
                            <div className="tw-name">{r.name} · <span className="tw-time">{r.time}</span></div>
                            <div className="tw-text">{r.text}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {replyOpenId === t.id && (
                    <div className="tw-reply-box">
                      <label className="tw-label">Student name</label>
                      <input className="tw-input" value={replyName} onChange={(e) => setReplyName(e.target.value)} placeholder="Your name" />
                      <label className="tw-label">Reply</label>
                      <textarea className="tw-textarea" rows={3} value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Write a reply" />
                      <div className="tw-dialog-actions">
                        <button className="tw-cancel" onClick={() => setReplyOpenId(null)}>Cancel</button>
                        <button className="tw-post" onClick={() => postReply(t.id)}>Reply</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* bottom nav removed */}

      {/* Removed floating compose; use header Post tab */}

      {composeOpen && (
        <div className="tw-modal">
          <div className="tw-dialog">
            <h3>New Twit</h3>
            <label className="tw-label">Student name</label>
            <input className="tw-input" value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Your name" />
            <label className="tw-label">Message</label>
            <textarea className="tw-textarea" value={twitText} onChange={(e) => setTwitText(e.target.value)} placeholder="What's happening?" rows={4} />
            <label className="tw-label">Image</label>
            <div className="tw-upload">
              <input type="file" accept="image/*" onChange={(e) => onSelectImage(e.target.files[0])} />
              {uploadPreview && (
                <div className="tw-upload-preview">
                  <img src={uploadPreview} alt="preview" />
                </div>
              )}
            </div>
            <div className="tw-dialog-actions">
              <button className="tw-cancel" onClick={cancelCompose}>Cancel</button>
              <button className="tw-post" onClick={postTwit}>Post</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}