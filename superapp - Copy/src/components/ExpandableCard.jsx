import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function ExpandableCard({ children, className = "", onExpand, onClose }) {
  const cardRef = useRef(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        closeCard();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [expanded]);

  const expandCard = () => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    // Persist original geometry
    card.dataset.x = rect.left;
    card.dataset.y = rect.top;
    card.dataset.w = rect.width;
    card.dataset.h = rect.height;

    gsap.set(card, {
      position: "fixed",
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      zIndex: 100,
    });

    gsap.to(card, {
      duration: 0.6,
      ease: "sine.inOut",
      left: 0,
      top: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
    });

    setExpanded(true);
    onExpand?.();
  };

  const closeCard = () => {
    const card = cardRef.current;

    gsap.to(card, {
      duration: 0.6,
      ease: "sine.inOut",
      left: card.dataset.x,
      top: card.dataset.y,
      width: card.dataset.w,
      height: card.dataset.h,
      borderRadius: 20,
      onComplete: () => {
        gsap.set(card, {
          position: "relative",
          width: "100%",
          height: "auto",
          zIndex: 1,
        });
      },
    });

    setExpanded(false);
    onClose?.();
  };

  return (
    <div
      ref={cardRef}
      className={`expandable-card ${className}`}
      onClick={!expanded ? expandCard : undefined}
    >
      {children}

      {expanded && (
        <button className="card-close" onClick={closeCard} aria-label="Close">
          ✖ Close
        </button>
      )}
    </div>
  );
}