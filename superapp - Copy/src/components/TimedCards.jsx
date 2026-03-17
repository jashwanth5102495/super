import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./TimedCards.css";

export default function TimedCards({
  cards = [],
  interval = 4,
  thumbWidth = 240,
  thumbHeight = 360,
  gap = 20,
}) {
  const cardRefs = useRef([]);
  const progressRef = useRef(null);
  const cycleTween = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, cards.length);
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
    const others = cardRefs.current
      .map((el, i) => ({ el, i }))
      .filter((o) => o.i !== activeIndex);

    const startX = rowStartRight(others.length);

    others.forEach((o, k) => {
      if (!o.el) return;
      gsap.set(o.el, { position: "fixed", zIndex: 10 });
      gsap.to(o.el, {
        duration: 0.6,
        ease: "sine.inOut",
        left: startX + k * (thumbWidth + gap),
        top: bottomY(),
        width: thumbWidth,
        height: thumbHeight,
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

    gsap.to(el, {
      duration: 0.6,
      ease: "sine.inOut",
      left: 0,
      top: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
      boxShadow: "0 0 0 rgba(0,0,0,0)",
      zIndex: 1,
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

  const runCycle = (index) => {
    placeThumbnails(index);
    expandActive(index);
    startProgress(interval, () => {
      const next = (index + 1) % cards.length;
      setActive(next);
      runCycle(next);
    });
  };

  const goNext = () => {
    const next = (active + 1) % cards.length;
    setActive(next);
    runCycle(next);
  };
  const goPrev = () => {
    const prev = (active - 1 + cards.length) % cards.length;
    setActive(prev);
    runCycle(prev);
  };

  useEffect(() => {
    if (!cards.length) return;
    runCycle(0);

    const onResize = () => {
      placeThumbnails(active);
      const el = cardRefs.current[active];
      if (el) {
        gsap.set(el, {
          position: "fixed",
          left: 0,
          top: 0,
          width: window.innerWidth,
          height: window.innerHeight,
          zIndex: 1,
          borderRadius: 0,
        });
      }
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cycleTween.current && cycleTween.current.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards.length, interval]);

  const activeCard = cards[active] || {};

  return (
    <div className="timed-cards">
      {cards.map((c, i) => (
        <div key={c.id} ref={(el) => (cardRefs.current[i] = el)} className="tc-card">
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
          <button className="tc-cta">Discover Location</button>
        </div>
      </div>

      {/* Topbar: arrows + progress */}
      <div className="tc-topbar">
        <button className="tc-arrow tc-arrow-left" aria-label="Previous" onClick={goPrev}>
          <span>←</span>
        </button>
        <div className="tc-progress tc-progress-top">
          <div className="tc-progress-bar" ref={progressRef} />
        </div>
        <button className="tc-arrow tc-arrow-right" aria-label="Next" onClick={goNext}>
          <span>→</span>
        </button>
      </div>

      <div className="tc-index">{String(active + 1).padStart(2, "0")}</div>
    </div>
  );
}