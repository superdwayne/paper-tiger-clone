"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollZoomSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main image zoom - starts very small, zooms to fill screen
      gsap.fromTo(
        imageRef.current,
        {
          scale: 0.3,
          borderRadius: "48px",
        },
        {
          scale: 1,
          borderRadius: "0px",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "top top",
            scrub: 0.5,
          },
        }
      );

      // Overlay darkens as we scroll
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        {
          opacity: 0.6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 50%",
            end: "top top",
            scrub: true,
          },
        }
      );

      // First text line - slides up from below
      gsap.fromTo(
        line1Ref.current,
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 30%",
            end: "top top",
            scrub: true,
          },
        }
      );

      // Second text line - slides up with delay
      gsap.fromTo(
        line2Ref.current,
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 20%",
            end: "top -5%",
            scrub: true,
          },
        }
      );

      // Parallax on text as we scroll past
      gsap.to(textRef.current, {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Slight zoom continue after pinned
      gsap.to(imageRef.current, {
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[200vh] bg-background"
    >
      {/* Sticky container */}
      <div
        ref={containerRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center"
      >
        {/* Zooming image container */}
        <div
          ref={imageRef}
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{
            transformOrigin: "center center",
          }}
        >
          {/* Video/Image background - using gradient as placeholder */}
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `
                radial-gradient(ellipse at 20% 80%, #ff6b9d 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, #b794f6 0%, transparent 50%),
                radial-gradient(ellipse at 50% 50%, #4fd1c5 0%, transparent 70%),
                linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)
              `,
              backgroundSize: "cover",
            }}
          />

          {/* Animated grain texture */}
          <div
            className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Dark overlay */}
          <div
            ref={overlayRef}
            className="absolute inset-0 bg-black opacity-0"
          />
        </div>

        {/* Text content */}
        <div
          ref={textRef}
          className="relative z-10 text-center px-6 max-w-6xl"
        >
          {/* Line 1 */}
          <div className="overflow-hidden">
            <div ref={line1Ref}>
              <h2
                className="text-[clamp(3rem,15vw,12rem)] font-bold uppercase leading-[0.85] text-white"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Think
              </h2>
            </div>
          </div>

          {/* Line 2 */}
          <div className="overflow-hidden">
            <div ref={line2Ref}>
              <h2
                className="text-[clamp(3rem,15vw,12rem)] font-bold uppercase leading-[0.85]"
                style={{
                  fontFamily: "var(--font-space-grotesk)",
                  background: "linear-gradient(90deg, #ff6b9d, #b794f6, #4fd1c5)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Bigger
              </h2>
            </div>
          </div>
        </div>

        {/* Corner accents */}
        <div className="absolute top-8 left-8 text-white/50 text-xs uppercase tracking-widest">
          Scroll to explore
        </div>
        <div className="absolute bottom-8 right-8 text-white/50 text-xs uppercase tracking-widest">
          Paper Tiger Studio
        </div>
      </div>
    </section>
  );
}
