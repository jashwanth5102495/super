import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./TimedCards.css";

export default function TimedCards({
  cards = [],
  interval = 4,
  thumbWidth = 240,
  thumbHeight = 360,
  gap = 20,
  onDiscover,
}) {
  const cardRefs = useRef([]);
  const progressRef = useRef(null);
  const cycleTween = useRef(null);
  const [active, setActive] = useState(0);
  // Maintain a queue order of card indices so active is always the front
  const [order, setOrder] = useState(cards.map((_, i) => i));

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, cards.length);
  }, [cards.length]);

  // Keep order in sync with cards length
  useEffect(() => {
    setOrder((prev) => {
      const base = cards.map((_, i) => i);
      // If previous order exists, try to preserve it where possible
      if (!prev.length) return base;
      const filtered = prev.filter((i) => i < base.length);
      const missing = base.filter((i) => !filtered.includes(i));
      return filtered.concat(missing);
    });
  }, [cards.length]);

  const bottomY = () => {
    const y = window.innerHeight - thumbHeight - 120;
    return Math.max(80, y);
  };
  // Start row anchored toward the right side with margin
  const rowStartRight = (count) => {
    const total = count * thumbWidth + (count - 1) * gap;
    const marginRight = 60;
    return Math.max(40, window.innerWidth - marginRight - total);
  };

  const placeThumbnails = (activeIndex) => {
    // Arrange thumbnails in queue order, excluding the active index
    const othersOrder = order.filter((i) => i !== activeIndex);

    // Responsive sizing: smaller thumbnails on mobile
    const isMobile = window.innerWidth <= 640;
    const w = isMobile ? Math.min(160, Math.floor(window.innerWidth * 0.38)) : thumbWidth;
    const h = isMobile ? Math.min(220, Math.floor(window.innerHeight * 0.35)) : thumbHeight;
    const g = isMobile ? 12 : gap;

    const marginRight = isMobile ? 12 : 30; // nudge closer to right edge
    const minLeft = isMobile ? 16 : 40;
    const total = othersOrder.length * w + (othersOrder.length - 1) * g;
    const startX = Math.max(minLeft, window.innerWidth - marginRight - total);

    const topY = Math.max(80, window.innerHeight - h - 120);

    othersOrder.forEach((idx, k) => {
      const el = cardRefs.current[idx];
      if (!el) return;
      // Ensure thumbnails aren’t darkened
      el.classList.remove("tc-full");
      gsap.set(el, { position: "fixed", zIndex: 300 });
      gsap.to(el, {
        duration: 0.6,
        ease: "sine.inOut",
        left: startX + k * (w + g),
        top: topY,
        width: w,
        height: h,
        borderRadius: 24,
        boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
        filter: "saturate(0.95)",
      });
    });
  };

  const expandActive = (activeIndex) => {
    const el = cardRefs.current[activeIndex];
    if (!el) return;

    const rect = el.getBoundingClientRect();

    gsap.set(el, {
      position: "fixed",
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      zIndex: 50,
    });

    // Apply dark overlay when fullscreen
    el.classList.add("tc-full");

    gsap.to(el, {
      duration: 0.6,
      ease: "sine.inOut",
      left: 0,
      top: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
      boxShadow: "0 0 0 rgba(0,0,0,0)",
      zIndex: 50,
    });
  };

  const startProgress = (seconds, onComplete) => {
    if (!progressRef.current) return;
    cycleTween.current && cycleTween.current.kill();
    gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });
    cycleTween.current = gsap.to(progressRef.current, {
      duration: seconds,
      ease: "linear",
      scaleX: 1,
      onComplete,
    });
  };

  const runCycle = (activeIndex) => {
    placeThumbnails(activeIndex);
    expandActive(activeIndex);
    startProgress(interval, () => {
      // Rotate the queue: move active to the back and continue
      setOrder((prev) => {
        if (!prev.length) return prev;
        const rotated = [...prev.slice(1), prev[0]];
        const nextActive = rotated[0];
        setActive(nextActive);
        // Continue the cycle with the new head of the queue
        setTimeout(() => runCycle(nextActive), 0);
        return rotated;
      });
    });
  };

  const goNext = () => {
    setOrder((prev) => {
      if (!prev.length) return prev;
      const rotated = [...prev.slice(1), prev[0]];
      const nextActive = rotated[0];
      setActive(nextActive);
      runCycle(nextActive);
      return rotated;
    });
  };
  const goPrev = () => {
    setOrder((prev) => {
      if (!prev.length) return prev;
      const rotated = [prev[prev.length - 1], ...prev.slice(0, prev.length - 1)];
      const prevActive = rotated[0];
      setActive(prevActive);
      runCycle(prevActive);
      return rotated;
    });
  };

  // Make thumbnails clickable: rotate queue so clicked becomes active
  const selectCard = (index) => {
    setOrder((prev) => {
      const pos = prev.indexOf(index);
      if (pos === -1) return prev;
      const rotated = [...prev.slice(pos), ...prev.slice(0, pos)];
      setActive(index);
      runCycle(index);
      return rotated;
    });
  };

  useEffect(() => {
    if (!cards.length || !order.length) return;
    // Start with the current head of the queue
    runCycle(order[0]);

    const onResize = () => {
      const currentActive = order[0];
      placeThumbnails(currentActive);
      const el = cardRefs.current[currentActive];
      if (el) {
        gsap.set(el, {
          position: "fixed",
          left: 0,
          top: 0,
          width: window.innerWidth,
          height: window.innerHeight,
          zIndex: 50,
          borderRadius: 0,
        });
        // Keep dark overlay on current fullscreen card
        el.classList.add("tc-full");
      }
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cycleTween.current && cycleTween.current.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards.length, interval, order.length]);

  const activeCard = cards[active] || {};

  return (
    <div className="timed-cards">
      {cards.map((c, i) => (
        <div
          key={c.id}
          ref={(el) => (cardRefs.current[i] = el)}
          className="tc-card"
          onClick={() => selectCard(i)}
        >
          <img src={c.image} alt={c.title} className="tc-img" />
          <div className="tc-overlay">
            <div className="tc-subtitle">{c.subtitle ?? c.location ?? ""}</div>
            <div className="tc-title">{c.title}</div>
          </div>
        </div>
      ))}

      <div className="tc-header">
        {activeCard.subtitle && <div className="tc-kicker">{activeCard.subtitle}</div>}
        <div className="tc-headline">{activeCard.title || ""}</div>
        <p className="tc-desc">Modern minimalistic vibe with smart design and smooth motion.</p>
        <div className="tc-cta-row">
          <button className="tc-cta" onClick={() => onDiscover && onDiscover(activeCard)}>Discover</button>
        </div>
      </div>

      {/* Topbar: progress only (arrows removed) */}
      <div className="tc-topbar">
        <div className="tc-progress tc-progress-top">
          <div className="tc-progress-bar" ref={progressRef} />
        </div>
      </div>

      <div className="tc-index">{String(active + 1).padStart(2, "0")}</div>
    </div>
  );
}