"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as React from "react";

import type { Service } from "@/lib/types";

interface Props {
  services: Service[];
}

export function ServicesScroller({ services }: Props) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!wrapperRef.current || !trackRef.current || services.length === 0) return;
    if (window.matchMedia("(max-width: 768px)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const distance = track.scrollWidth - window.innerWidth + 40;
      gsap.to(track, {
        x: () => `-${distance}px`,
        ease: "none",
        scrollTrigger: {
          trigger: wrapperRef.current!,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [services.length]);

  if (services.length === 0) return null;

  return (
    <div ref={wrapperRef} className="relative hidden md:block">
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-6 px-6 will-change-transform md:px-10"
          style={{ width: "max-content" }}
        >
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex h-72 w-[360px] flex-shrink-0 flex-col justify-between rounded-2xl border border-white/[0.06] bg-gradient-to-b from-ink-100 to-ink-50 p-6 transition-colors hover:border-white/20"
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-silver-500">
                  {service.icon}
                </span>
                <h3 className="mt-4 font-display text-xl text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver-300">{service.summary}</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.06] pt-4 text-[11px] uppercase tracking-[0.22em] text-silver-400">
                <span>#{service.order || service.id}</span>
                <span className="text-silver-200">→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
