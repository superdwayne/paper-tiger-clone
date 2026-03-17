"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Placeholder client logos - in production these would be real images
const clients = [
  { name: "Google", id: 1 },
  { name: "Apple", id: 2 },
  { name: "Netflix", id: 3 },
  { name: "Spotify", id: 4 },
  { name: "Adobe", id: 5 },
  { name: "Airbnb", id: 6 },
  { name: "Slack", id: 7 },
  { name: "Dropbox", id: 8 },
  { name: "Stripe", id: 9 },
  { name: "Figma", id: 10 },
];

export default function ClientMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Staggered opacity for logos
      const logos = document.querySelectorAll(".client-logo");
      gsap.fromTo(
        logos,
        { opacity: 0.3 },
        {
          opacity: 0.6,
          duration: 0.5,
          stagger: {
            each: 0.1,
            repeat: -1,
            yoyo: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Double the clients for seamless loop
  const doubledClients = [...clients, ...clients];

  return (
    <section
      ref={sectionRef}
      className="py-20 border-y border-foreground/10 overflow-hidden"
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 mb-12">
        <p className="text-sm uppercase tracking-widest text-muted">
          Trusted by Industry Leaders
        </p>
      </div>

      <div className="relative">
        {/* Gradient overlays for smooth edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Marquee container */}
        <div ref={marqueeRef} className="flex animate-marquee">
          {doubledClients.map((client, index) => (
            <div
              key={`${client.id}-${index}`}
              className="client-logo flex-shrink-0 px-8 md:px-16"
            >
              {/* Placeholder logo - text-based */}
              <div className="flex items-center justify-center h-16 px-8 border border-foreground/20 rounded-lg opacity-60 hover:opacity-100 transition-opacity duration-300">
                <span className="text-lg md:text-xl font-semibold tracking-wide whitespace-nowrap">
                  {client.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
