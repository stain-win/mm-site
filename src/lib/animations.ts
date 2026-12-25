import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * All motion lives here. Content is fully visible without JS (SEO / no-JS);
 * the `js` class on <html> opts elements into their hidden initial states.
 */
export function initAnimations(): () => void {
  gsap.registerPlugin(ScrollTrigger);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return () => {};

  const ctx = gsap.context(() => {
    // Hero load sequence: lines rise out of clipped wrappers, then meta fades in.
    const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
    intro
      .to(".hero-ch", {
        y: 0,
        duration: 1,
        stagger: 0.035,
        delay: 0.15
      })
      .to(
        "[data-reveal='hero']",
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 },
        "-=0.55"
      );

    gsap.set("[data-reveal='hero']", { y: 24 });

    // Generic scroll reveals.
    gsap.utils.toArray<HTMLElement>("[data-reveal='up']").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          // clamp() keeps triggers reachable for elements near the page bottom
          scrollTrigger: { trigger: el, start: "clamp(top 86%)" }
        }
      );
    });

    // Oversized section labels drift horizontally as you scroll past them.
    gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
      const dir = el.dataset.drift === "left" ? -1 : 1;
      gsap.fromTo(
        el,
        { xPercent: dir * 6 },
        {
          xPercent: dir * -6,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true }
        }
      );
    });

    // Work spreads: art panels drift vertically inside their frames (parallax),
    // and each panel scales open as it enters.
    gsap.utils.toArray<HTMLElement>(".work-spread").forEach((spread) => {
      const art = spread.querySelector(".art-bg");
      if (art) {
        gsap.fromTo(
          art,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: spread, start: "top bottom", end: "bottom top", scrub: true }
          }
        );
      }
      const frame = spread.querySelector(".work-art");
      if (frame) {
        gsap.fromTo(
          frame,
          { opacity: 0, scale: 0.96, y: 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: spread, start: "clamp(top 82%)" }
          }
        );
      }
    });

    // The glyph field fades away as the work section arrives.
    gsap.to("#hero-field", {
      opacity: 0.2,
      yPercent: 10,
      ease: "none",
      scrollTrigger: { trigger: "#work", start: "top bottom", end: "top 30%", scrub: true }
    });
  });

  // Trigger positions are computed against pre-webfont layout; recompute once
  // fonts (and their reflow) have settled so late sections still reveal.
  void document.fonts.ready.then(() => ScrollTrigger.refresh());

  return () => ctx.revert();
}
