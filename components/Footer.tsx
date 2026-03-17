"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, Twitter, Linkedin, Dribbble, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  navigation: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  services: [
    { label: "Brand Identity", href: "#" },
    { label: "Web Design", href: "#" },
    { label: "Digital Marketing", href: "#" },
    { label: "Motion Design", href: "#" },
  ],
  social: [
    { label: "Instagram", href: "#", icon: Instagram },
    { label: "Twitter", href: "#", icon: Twitter },
    { label: "LinkedIn", href: "#", icon: Linkedin },
    { label: "Dribbble", href: "#", icon: Dribbble },
  ],
};

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // CTA section animation
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 85%",
          },
        }
      );

      // Footer links stagger
      const columns = footerRef.current?.querySelectorAll(".footer-column");
      if (columns) {
        gsap.fromTo(
          columns,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer id="contact" ref={footerRef} className="bg-background">
      {/* CTA Section */}
      <div
        ref={ctaRef}
        className="border-t border-foreground/10 py-24 md:py-32 px-6 md:px-12"
      >
        <div className="max-w-[1800px] mx-auto text-center">
          <p className="text-sm uppercase tracking-widest text-muted mb-6">
            Ready to start a project?
          </p>
          <h2
            className="text-display-lg font-bold uppercase mb-8"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Let&apos;s Create<br />
            <span className="text-accent-lagoon">Something Bold</span>
          </h2>
          <a
            href="mailto:hello@papertiger.studio"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-foreground text-background text-lg uppercase tracking-wider rounded-full hover:bg-accent-pink transition-colors duration-300"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-foreground/10 py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="footer-column lg:col-span-1">
              <a
                href="/"
                className="text-2xl font-bold tracking-tight inline-block mb-6"
              >
                PAPER TIGER
              </a>
              <p className="text-muted text-sm leading-relaxed max-w-xs">
                Award-winning creative studio crafting bold digital experiences
                that captivate and convert.
              </p>
            </div>

            {/* Navigation */}
            <div className="footer-column">
              <h3 className="text-sm uppercase tracking-widest text-muted mb-6">
                Navigation
              </h3>
              <ul className="space-y-4">
                {footerLinks.navigation.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-foreground hover:text-accent-pink transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-column">
              <h3 className="text-sm uppercase tracking-widest text-muted mb-6">
                Services
              </h3>
              <ul className="space-y-4">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-foreground hover:text-accent-pink transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Contact */}
            <div className="footer-column">
              <h3 className="text-sm uppercase tracking-widest text-muted mb-6">
                Connect
              </h3>
              <div className="flex gap-4 mb-6">
                {footerLinks.social.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="p-3 border border-foreground/20 rounded-full hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-300"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
              <a
                href="mailto:hello@papertiger.studio"
                className="text-foreground hover:text-accent-pink transition-colors duration-300"
              >
                hello@papertiger.studio
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-foreground/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted">
              © {new Date().getFullYear()} Paper Tiger. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted">
              <a
                href="#"
                className="hover:text-foreground transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-foreground transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
