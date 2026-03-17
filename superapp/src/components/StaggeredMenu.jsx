import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./StaggeredMenu.css";

export default function StaggeredMenu({
  position = "right",
  colors = ["#B19EEF", "#5227FF"],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className = "",
  logoUrl,
  menuButtonColor = "#fff",
  openMenuButtonColor = "#fff",
  accentColor = "#5227FF",
  changeMenuColorOnOpen = true,
  isFixed = false,
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose,
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const openTlRef = useRef(null);
  const busyRef = useRef(false);

  // Initial setup
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      if (!panel) return;
      const offscreen = position === "left" ? -100 : 100;
      const preLayers = preContainer ? Array.from(preContainer.querySelectorAll(".sm-prelayer")) : [];
      gsap.set([panel, ...preLayers], { xPercent: offscreen });
      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    });
    return () => ctx.revert();
  }, [menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    if (!panel) return null;

    const preLayers = preLayersRef.current
      ? Array.from(preLayersRef.current.querySelectorAll(".sm-prelayer"))
      : [];

    openTlRef.current?.kill();

    const tl = gsap.timeline({ paused: true });

    // Slide in colored pre-layers
    preLayers.forEach((el, i) => {
      const start = Number(gsap.getProperty(el, "xPercent"));
      tl.fromTo(
        el,
        { xPercent: start },
        { xPercent: 0, duration: 0.5, ease: "power4.out" },
        i * 0.07
      );
    });

    const lastTime = preLayers.length ? (preLayers.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (preLayers.length ? 0.08 : 0);

    // Slide panel
    tl.fromTo(
      panel,
      { xPercent: Number(gsap.getProperty(panel, "xPercent")) },
      { xPercent: 0, duration: 0.65, ease: "power4.out" },
      panelInsertTime
    );

    // Stagger menu items
    const itemEls = Array.from(panel.querySelectorAll(".sm-panel-itemLabel"));
    const numberEls = Array.from(panel.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item"));
    const socialTitle = panel.querySelector(".sm-socials-title");
    const socialLinks = Array.from(panel.querySelectorAll(".sm-socials-link"));

    if (itemEls.length) {
      gsap.set(itemEls, { yPercent: 140, rotate: 10 });
      const itemsStartRatio = 0.15;
      const itemsStart = panelInsertTime + 0.65 * itemsStartRatio;
      tl.to(
        itemEls,
        { yPercent: 0, rotate: 0, duration: 1, ease: "power4.out", stagger: { each: 0.1, from: "start" } },
        itemsStart
      );
      if (numberEls.length) {
        gsap.set(numberEls, { "--sm-num-opacity": 0 });
        tl.to(
          numberEls,
          { duration: 0.6, ease: "power2.out", "--sm-num-opacity": 1, stagger: { each: 0.08, from: "start" } },
          itemsStart + 0.1
        );
      }
    }

    if (displaySocials) {
      if (socialTitle) tl.fromTo(socialTitle, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 
        panelInsertTime + 0.5);
      if (socialLinks.length) {
        gsap.set(socialLinks, { y: 25, opacity: 0 });
        tl.to(socialLinks, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" }, 
          panelInsertTime + 0.6);
      }
    }

    return tl;
  }, [displaySocials]);

  const openMenu = () => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (!tl) { busyRef.current = false; return; }
    openTlRef.current = tl;
    tl.eventCallback("onComplete", () => { busyRef.current = false; onMenuOpen?.(); });
    tl.play();
    setOpen(true);
    if (changeMenuColorOnOpen && toggleBtnRef.current) {
      gsap.to(toggleBtnRef.current, { color: openMenuButtonColor, duration: 0.25 });
    }
  };

  const closeMenu = () => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = openTlRef.current;
    if (!tl) { busyRef.current = false; return; }
    tl.eventCallback("onReverseComplete", () => { busyRef.current = false; onMenuClose?.(); });
    tl.reverse();
    setOpen(false);
    if (changeMenuColorOnOpen && toggleBtnRef.current) {
      gsap.to(toggleBtnRef.current, { color: menuButtonColor, duration: 0.25 });
    }
  };

  const toggleMenu = () => { (open ? closeMenu : openMenu)(); };

  const handleClickAway = () => { if (closeOnClickAway && open) closeMenu(); };

  const numberingAttr = displayItemNumbering ? { "data-numbering": true } : {};

  return (
    <div className={"staggered-menu " + className + (isFixed ? " fixed" : "")}>
      {/* Toggle button */}
      <button
        ref={toggleBtnRef}
        className={"sm-toggle " + (open ? "open" : "")}
        onClick={toggleMenu}
        aria-label={open ? "Close menu" : "Open menu"}
        style={{ borderColor: accentColor }}
      >
        <div className="sm-toggle-icon" aria-hidden>
          <span></span>
          <span></span>
        </div>
        <div className="sm-toggle-text">{open ? "Close" : "Menu"}</div>
      </button>

      {/* Click-away overlay */}
      {open && <div className="sm-overlay" onClick={handleClickAway} />}

      {/* Pre-layers */}
      <div ref={preLayersRef} className={"sm-prelayers " + (position === "left" ? "left" : "right")}>
        {colors.map((c, i) => (
          <div key={i} className="sm-prelayer" style={{ background: c }}></div>
        ))}
      </div>

      {/* Panel */}
      <aside ref={panelRef} className={"sm-panel " + (position === "left" ? "left" : "right")}
        style={{ borderColor: accentColor }}
      >
        <div className="sm-panel-head">
          {logoUrl && <img className="sm-logo" src={logoUrl} alt="logo" />}
          <button className="sm-close" onClick={closeMenu} aria-label="Close">×</button>
        </div>

        <nav className="sm-panel-list" {...numberingAttr}>
          {items.map((item, idx) => (
            <a
              key={idx}
              className="sm-panel-item"
              href={item.link || "#"}
              aria-label={item.ariaLabel || item.label}
              onClick={(e) => {
                if (item.onClick) {
                  e.preventDefault();
                  item.onClick(item);
                  // Close the menu after selecting an item
                  closeMenu();
                }
              }}
            >
              {displayItemNumbering && (
                <span className="sm-panel-num" aria-hidden>
                  {String(idx + 1).padStart(2, "0")}
                </span>
              )}
              <span className="sm-panel-itemLabel">{item.label}</span>
            </a>
          ))}
        </nav>

        {displaySocials && (
          <div className="sm-socials">
            <div className="sm-socials-title">Follow</div>
            <div className="sm-socials-links">
              {socialItems.map((s, i) => (
                <a key={i} className="sm-socials-link" href={s.link} target="_blank" rel="noreferrer">{s.label}</a>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}