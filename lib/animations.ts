"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Text reveal animation - animates characters up with stagger
export const animateTextReveal = (
  element: HTMLElement | null,
  options?: {
    duration?: number;
    stagger?: number;
    delay?: number;
    ease?: string;
  }
) => {
  if (!element) return;

  const { duration = 0.8, stagger = 0.02, delay = 0, ease = "power3.out" } = options || {};

  // Split text into spans for animation
  const text = element.innerText;
  element.innerHTML = text
    .split("")
    .map((char) => `<span class="inline-block">${char === " " ? "&nbsp;" : char}</span>`)
    .join("");

  const chars = element.querySelectorAll("span");

  gsap.fromTo(
    chars,
    { y: "100%", opacity: 0 },
    {
      y: "0%",
      opacity: 1,
      duration,
      stagger,
      delay,
      ease,
    }
  );
};

// Fade in animation with y transform
export const animateFadeIn = (
  element: HTMLElement | null,
  options?: {
    duration?: number;
    y?: number;
    delay?: number;
    ease?: string;
  }
) => {
  if (!element) return;

  const { duration = 0.8, y = 30, delay = 0, ease = "power3.out" } = options || {};

  gsap.fromTo(
    element,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease,
    }
  );
};

// Staggered fade in for multiple elements
export const animateStaggerFadeIn = (
  elements: HTMLElement[] | NodeListOf<Element> | null,
  options?: {
    duration?: number;
    y?: number;
    stagger?: number;
    delay?: number;
    ease?: string;
  }
) => {
  if (!elements || (elements instanceof Array && elements.length === 0)) return;

  const { duration = 0.6, y = 40, stagger = 0.1, delay = 0, ease = "power3.out" } = options || {};

  gsap.fromTo(
    elements,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      delay,
      ease,
    }
  );
};

// Scroll-triggered animation
export const animateOnScroll = (
  element: HTMLElement | null,
  animation: gsap.TweenVars,
  triggerOptions?: ScrollTrigger.Vars
) => {
  if (!element) return;

  return gsap.from(element, {
    ...animation,
    scrollTrigger: {
      trigger: element,
      start: "top 80%",
      toggleActions: "play none none none",
      ...triggerOptions,
    },
  });
};

// Scale hover animation
export const createHoverAnimation = (element: HTMLElement | null, scale = 1.02) => {
  if (!element) return;

  const tl = gsap.timeline({ paused: true });
  tl.to(element, {
    scale,
    duration: 0.3,
    ease: "power2.out",
  });

  element.addEventListener("mouseenter", () => tl.play());
  element.addEventListener("mouseleave", () => tl.reverse());

  return tl;
};

// Page load orchestration
export const orchestratePageLoad = (selectors: string[]) => {
  const tl = gsap.timeline();

  selectors.forEach((selector, index) => {
    const elements = document.querySelectorAll(selector);
    if (elements.length > 0) {
      tl.fromTo(
        elements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
        },
        index * 0.2
      );
    }
  });

  return tl;
};

// Line reveal animation (for headlines)
export const animateLineReveal = (
  element: HTMLElement | null,
  options?: {
    duration?: number;
    delay?: number;
    ease?: string;
  }
) => {
  if (!element) return;

  const { duration = 1, delay = 0, ease = "power3.out" } = options || {};

  // Wrap each line in a div with overflow hidden
  const lines = element.innerHTML.split("<br>");
  element.innerHTML = lines
    .map(
      (line) =>
        `<div class="overflow-hidden"><span class="inline-block translate-y-full">${line}</span></div>`
    )
    .join("");

  const spans = element.querySelectorAll("span");

  gsap.to(spans, {
    y: 0,
    duration,
    delay,
    stagger: 0.1,
    ease,
  });
};
