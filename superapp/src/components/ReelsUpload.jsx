import React, { useEffect, useRef, useState } from "react";
import "./ReelsUpload.css";
import { useNavigate } from "react-router-dom";

export default function ReelsUpload() {
  const navigate = useNavigate();
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!videoFile) return;
    const url = URL.createObjectURL(videoFile);
    setVideoUrl(url);
    // Do not revoke here to allow Admin to preview; revoke on delete
    return () => {};
  }, [videoFile]);

  const onPick = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("video/")) {
      alert("Please select a video file.");
      return;
    }
    setVideoFile(f);
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const f = e.dataTransfer.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("video/")) {
      alert("Please drop a video file.");
      return;
    }
    setVideoFile(f);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };
  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const onPost = () => {
    if (!videoFile) {
      alert("Choose a video to post.");
      return;
    }
    const item = { id: "vid_" + Date.now(), caption, videoUrl };
    try {
      const curr = JSON.parse(localStorage.getItem("uploadedVideos") || "[]");
      localStorage.setItem("uploadedVideos", JSON.stringify([item, ...curr]));
    } catch {}
    alert("Video posted successfully! (saved to Admin)");
    navigate("/tiktok");
  };

  const onDiscard = () => {
    setVideoFile(null);
    setVideoUrl("");
    setCaption("");
  };

  return (
    <div className="reels-page">
      <header className="reels-head">
        <button className="reels-back" onClick={() => navigate(-1)} aria-label="Back">←</button>
        <div className="reels-title">Upload</div>
        <div className="reels-actions">
          <button className="reels-post" onClick={onPost} disabled={!videoFile}>Post</button>
          <button className="reels-discard" onClick={onDiscard} disabled={!videoFile && !caption}>Discard</button>
        </div>
      </header>

      <main className="reels-main">
        <section
          className={`reels-drop ${dragActive ? "drag" : ""}`}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          aria-label="Choose or drop a video"
        >
          {!videoUrl ? (
            <div className="reels-empty">
              <div className="reels-icon">🎬</div>
              <div className="reels-text">Tap to choose or drag & drop a video</div>
              <input
                ref={inputRef}
                type="file"
                accept="video/*"
                onChange={onPick}
                className="reels-file"
              />
            </div>
          ) : (
            <div className="reels-player-wrap">
              <video
                key={videoUrl}
                src={videoUrl}
                className="reels-player"
                playsInline
                controls
                loop
                muted
              />
            </div>
          )}
        </section>

        <section className="reels-meta">
          <label className="reels-label" htmlFor="caption">Caption</label>
          <textarea
            id="caption"
            className="reels-caption"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            maxLength={2200}
            rows={3}
          />
          <div className="reels-note">Portrait videos (9:16) look best. Max length depends on platform.</div>
        </section>
      </main>

      <footer className="reels-footer">
        <button className="reels-post" onClick={onPost} disabled={!videoFile}>Post</button>
        <button className="reels-discard" onClick={onDiscard} disabled={!videoFile && !caption}>Discard</button>
      </footer>
    </div>
  );
}