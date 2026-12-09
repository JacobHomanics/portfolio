"use client";

// Ported from the ProjectCarousel on the previous site's newer pages: shows one project at a time
// and cross-fades to the next on a timer, looping forever. It holds while the pointer is over it
// or a finger is on it, or keyboard focus is inside it, and it has a pause button (WCAG 2.2.2).
// Previous and next arrows sit on the image, and the left and right arrow keys work while focus is
// inside it. With reduced motion on, it doesn't change on its own.

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "./projects-data";

const HOLD_MS = 4500;
const FADE_MS = 1000;
const RESUME_AFTER_TOUCH_MS = 1500;
const MAX_SLIDE_WIDTH = 600;

// Colors from the previous site's palette.
const colors = {
  surface: "#FFFCF7",
  surfaceMuted: "#E8E2D2",
  border: "#D9D0C0",
  heading: "#3E1F2C",
  textMuted: "#5C5648",
};

const count = projects.length;

/** The project name is the start of its description, with the name itself in bold. */
function DescriptionWithName({ name, description }: { name: string; description: string }) {
  const at = description.indexOf(name);
  if (at === -1) return <>{description}</>;
  return (
    <>
      {description.slice(0, at)}
      <strong style={{ color: colors.heading }}>{name}</strong>
      {description.slice(at + name.length)}
    </>
  );
}

export default function ProjectShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [touching, setTouching] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [announce, setAnnounce] = useState(false);
  const touchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const slideWidth = Math.min(MAX_SLIDE_WIDTH, Math.max(containerWidth - 48, 240));
  const paused = hovering || touching || focused || userPaused;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setContainerWidth(el.clientWidth));
    observer.observe(el);
    setContainerWidth(el.clientWidth);
    return () => observer.disconnect();
  }, []);

  const showProject = useCallback((next: number) => setIndex(next), []);
  const step = (by: number) => {
    setAnnounce(true);
    showProject((index + by + count) % count);
  };

  useEffect(() => {
    if (reduceMotion || paused || containerWidth === 0) return;
    const timer = setTimeout(() => showProject((index + 1) % count), HOLD_MS);
    return () => clearTimeout(timer);
  }, [index, reduceMotion, paused, containerWidth, showProject]);

  useEffect(
    () => () => {
      if (touchTimer.current) clearTimeout(touchTimer.current);
    },
    [],
  );

  const onTouchStart = () => {
    if (touchTimer.current) clearTimeout(touchTimer.current);
    setTouching(true);
  };
  const onTouchEnd = () => {
    if (touchTimer.current) clearTimeout(touchTimer.current);
    touchTimer.current = setTimeout(() => setTouching(false), RESUME_AFTER_TOUCH_MS);
  };

  const compact = containerWidth < 500;
  const imageHeight = `min(${Math.round(slideWidth / (compact ? 2.2 : 16 / 9))}px, ${compact ? 13 : 24}dvh)`;
  // On a short phone image the arrows sit at its bottom corners, clear of the pause button.
  const arrowTop = compact ? `calc(${imageHeight} - 44px)` : `calc(${imageHeight} / 2 - 18px)`;

  return (
    <section
      ref={rootRef}
      aria-labelledby="projects-heading"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      // Keyboard focus on a project link holds the carousel. Focus on the pause button does not, so
      // pressing "Play" actually plays.
      onFocus={e => setFocused(!(e.target as HTMLElement).closest(".carousel-toggle"))}
      onBlur={() => setFocused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      onKeyDown={e => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
      }}
      style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", opacity: containerWidth === 0 ? 0 : 1 }}
    >
      {/* All cards share one grid cell, so the frame is as tall as the longest description and
          every description shows in full. */}
      <h2 id="projects-heading" className="showcase-heading">
        What Has Jacob Built?
      </h2>
      <div style={{ display: "grid", width: slideWidth, position: "relative" }}>
        {projects.map((p, i) => (
          <div
            key={p.name}
            aria-hidden={i !== index}
            style={{
              gridArea: "1 / 1",
              opacity: i === index ? 1 : 0,
              pointerEvents: i === index ? "auto" : "none",
              transition: reduceMotion ? "none" : `opacity ${FADE_MS}ms ease`,
            }}
          >
            {/* A project with no url shows as a plain card, not a link. */}
            <a
              {...(p.url
                ? { href: p.url, target: "_blank", rel: "noopener noreferrer", "aria-label": p.name, tabIndex: i === index ? 0 : -1 }
                : {})}
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                overflow: "hidden",
                borderRadius: 16,
                border: `1px solid ${colors.border}`,
                background: colors.surface,
                textDecoration: "none",
                boxSizing: "border-box",
              }}
            >
              <div style={{ position: "relative", width: "100%", height: imageHeight, background: colors.surfaceMuted }}>
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 648px) 100vw, 600px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                <div
                  style={{
                    fontSize: 14,
                    lineHeight: "21px",
                    color: colors.textMuted,
                  }}
                >
                  <DescriptionWithName name={p.name} description={p.description} />
                </div>
              </div>
            </a>
          </div>
        ))}
        <button
          type="button"
          aria-label="Previous project"
          className="carousel-arrow carousel-arrow-prev"
          style={{ top: arrowTop }}
          onClick={() => step(-1)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Next project"
          className="carousel-arrow carousel-arrow-next"
          style={{ top: arrowTop }}
          onClick={() => step(1)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setUserPaused(p => !p)}
            aria-label={userPaused ? "Play project carousel" : "Pause project carousel"}
            aria-pressed={userPaused}
            className="carousel-toggle"
          >
            {userPaused ? (
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M7 4l13 8-13 8z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
      </div>

      <p aria-live="polite" className="sr-only">
        {announce ? `Project ${index + 1} of ${count}: ${projects[index].name}` : ""}
      </p>
    </section>
  );
}
