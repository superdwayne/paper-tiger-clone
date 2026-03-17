"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface ProjectCardProps {
  title: string;
  category: string;
  imageUrl: string;
  color: string;
  index: number;
}

export default function ProjectCard({
  title,
  category,
  imageUrl,
  color,
  index,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const image = imageRef.current;
    const overlay = overlayRef.current;

    if (!card || !image || !overlay) return;

    // Hover animation
    const handleMouseEnter = () => {
      gsap.to(image, {
        scale: 1.05,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(overlay, {
        opacity: 0.3,
        duration: 0.4,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(image, {
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.4,
      });
    };

    card.addEventListener("mouseenter", handleMouseEnter);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="project-card group cursor-pointer"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image container */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-4">
        {/* Background placeholder with color */}
        <div
          ref={imageRef}
          className="absolute inset-0 transition-transform duration-500"
          style={{ backgroundColor: color }}
        >
          {/* Placeholder pattern */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl font-bold text-white/20 uppercase">
              {title.charAt(0)}
            </div>
          </div>

          {/* If imageUrl is provided and not a placeholder, show image */}
          {imageUrl && !imageUrl.includes("placeholder") && (
            <img
              src={imageUrl}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </div>

        {/* Hover overlay */}
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-accent-pink opacity-0 mix-blend-multiply"
        />

        {/* View button - appears on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="px-6 py-3 bg-white text-background text-sm uppercase tracking-wider rounded-full">
            View Project
          </span>
        </div>
      </div>

      {/* Project info */}
      <div className="space-y-1">
        <p className="text-sm text-muted uppercase tracking-wider">{category}</p>
        <h3 className="text-xl md:text-2xl font-semibold group-hover:text-accent-pink transition-colors duration-300">
          {title}
        </h3>
      </div>
    </div>
  );
}
