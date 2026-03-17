"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Nebula Studios",
    category: "Brand Identity",
    imageUrl: "/images/project-1.jpg",
    color: "#ff6b9d",
  },
  {
    id: 2,
    title: "Quantum Finance",
    category: "Web Design",
    imageUrl: "/images/project-2.jpg",
    color: "#b794f6",
  },
  {
    id: 3,
    title: "Atlas Ventures",
    category: "Digital Campaign",
    imageUrl: "/images/project-3.jpg",
    color: "#4fd1c5",
  },
  {
    id: 4,
    title: "Echo AI",
    category: "Product Design",
    imageUrl: "/images/project-4.jpg",
    color: "#f6ad55",
  },
  {
    id: 5,
    title: "Verde Organics",
    category: "E-Commerce",
    imageUrl: "/images/project-5.jpg",
    color: "#68d391",
  },
  {
    id: 6,
    title: "Prism Media",
    category: "Motion Design",
    imageUrl: "/images/project-6.jpg",
    color: "#63b3ed",
  },
  {
    id: 7,
    title: "Solstice Hotels",
    category: "Brand Identity",
    imageUrl: "/images/project-7.jpg",
    color: "#fc8181",
  },
  {
    id: 8,
    title: "Cipher Security",
    category: "Web Development",
    imageUrl: "/images/project-8.jpg",
    color: "#9f7aea",
  },
];

export default function WorkShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
          },
        }
      );

      // Staggered entrance for project cards
      const cards = gridRef.current?.querySelectorAll(".project-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 75%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12"
    >
      <div className="max-w-[1800px] mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="mb-16 md:mb-24">
          <p className="text-sm uppercase tracking-widest text-muted mb-4">
            Selected Work
          </p>
          <h2
            className="text-display-lg font-bold uppercase"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Featured<br />
            <span className="text-accent-lavender">Projects</span>
          </h2>
        </div>

        {/* Project Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              category={project.category}
              imageUrl={project.imageUrl}
              color={project.color}
              index={index}
            />
          ))}
        </div>

        {/* View All CTA */}
        <div className="flex justify-center mt-16 md:mt-24">
          <a
            href="#"
            className="group inline-flex items-center gap-3 px-8 py-4 border border-foreground/20 text-foreground text-sm uppercase tracking-wider rounded-full hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-300"
          >
            <span>View All Projects</span>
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
        </div>
      </div>
    </section>
  );
}
