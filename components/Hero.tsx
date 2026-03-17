"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create timeline for orchestrated animations
      const tl = gsap.timeline({ delay: 0.5 });

      // Animate headline words with stagger
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll(".word");
        tl.fromTo(
          words,
          {
            y: "100%",
            opacity: 0,
          },
          {
            y: "0%",
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
          }
        );
      }

      // Animate subline
      if (sublineRef.current) {
        tl.fromTo(
          sublineRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        );
      }

      // Animate CTA
      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.4"
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Split headline into words for animation
  const headlineWords = ["We", "Create", "Bold", "Digital", "Experiences"];

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-20"
    >
      <div className="max-w-[1800px] mx-auto w-full">
        {/* Main Headline */}
        <h1
          ref={headlineRef}
          className="text-display-xl font-bold uppercase leading-[0.9] mb-8"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          {headlineWords.map((word, index) => (
            <span key={index} className="overflow-hidden inline-block mr-[0.2em]">
              <span
                className="word inline-block"
                style={{
                  color: index === 2 ? "var(--accent-pink)" : undefined,
                }}
              >
                {word}
              </span>
            </span>
          ))}
        </h1>

        {/* Subline */}
        <p
          ref={sublineRef}
          className="text-xl md:text-2xl text-muted max-w-2xl mb-12 leading-relaxed"
        >
          Paper Tiger is an award-winning creative studio specializing in brand identity,
          digital design, and immersive web experiences that captivate and convert.
        </p>

        {/* CTA */}
        <div ref={ctaRef} className="flex flex-wrap gap-4">
          <a
            href="#work"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background text-sm uppercase tracking-wider rounded-full hover:bg-accent-pink transition-all duration-300"
          >
            <span>View Our Work</span>
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 border border-foreground/20 text-foreground text-sm uppercase tracking-wider rounded-full hover:border-foreground transition-colors duration-300"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-muted">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-16 bg-gradient-to-b from-muted to-transparent" />
        </div>
      </div>
    </section>
  );
}
