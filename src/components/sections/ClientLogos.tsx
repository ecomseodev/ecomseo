"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import { useLocale } from "@/lib/i18n/useTranslations";
import { aboutUsT } from "@/lib/i18n/translations/home";

const clientLogos: { src: string; alt: string; noFilter?: boolean; wide?: boolean }[] = [
  { src: "/images/clients/hike.svg", alt: "Hike" },
  { src: "/images/clients/me-logo.png", alt: "Mother's Earth" },
  { src: "/images/clients/smooche.svg", alt: "Smooche", wide: true },
  { src: "/images/clients/tobios-logo.png", alt: "Tobio's Kits" },
  { src: "/images/clients/thegroovd.png", alt: "The Groovd" },
  { src: "/images/clients/heyshape.png", alt: "HEYSHAPE", noFilter: true, wide: true },
];

const COPIES = 4;
const scrollLogos = Array.from({ length: COPIES }, () => clientLogos).flat();
const SPEED = 40; // px per second

export default function ClientLogos() {
  const locale = useLocale();
  const t = aboutUsT[locale];

  const trackRef = useRef<HTMLDivElement>(null);
  const state = useRef({
    x: 0,
    setWidth: 0,
    dragging: false,
    hovering: false,
    pointerId: -1,
    lastX: 0,
    lastT: 0,
    velocity: 0,
    moved: 0,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const s = state.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      s.setWidth = track.scrollWidth / COPIES;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    let raf = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (!s.dragging) {
        if (Math.abs(s.velocity) > 5) {
          s.x += s.velocity * dt;
          s.velocity *= Math.pow(0.04, dt);
        } else if (!s.hovering && !reduceMotion) {
          s.velocity = 0;
          s.x -= SPEED * dt;
        }
      }
      if (s.setWidth > 0) {
        s.x = ((s.x % s.setWidth) - s.setWidth) % s.setWidth;
      }
      track.style.transform = `translate3d(${s.x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    s.dragging = true;
    s.pointerId = e.pointerId;
    s.lastX = e.clientX;
    s.lastT = performance.now();
    s.velocity = 0;
    s.moved = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging || e.pointerId !== s.pointerId) return;
    const now = performance.now();
    const dx = e.clientX - s.lastX;
    const dt = Math.max((now - s.lastT) / 1000, 0.001);
    s.x += dx;
    s.moved += Math.abs(dx);
    s.velocity = 0.8 * (dx / dt) + 0.2 * s.velocity;
    s.lastX = e.clientX;
    s.lastT = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (e.pointerId !== s.pointerId) return;
    s.dragging = false;
    s.pointerId = -1;
    if (performance.now() - s.lastT > 80) s.velocity = 0;
    s.velocity = Math.max(-2500, Math.min(2500, s.velocity));
  };

  return (
    <section className="w-full pt-12 md:pt-20 pb-16">
      <div className="flex justify-center mb-6">
        <Badge text={t.badge} />
      </div>
      <div
        className="relative overflow-hidden w-full cursor-grab active:cursor-grabbing select-none"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") state.current.hovering = true;
        }}
        onPointerLeave={() => {
          state.current.hovering = false;
        }}
      >
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div
          ref={trackRef}
          className="flex w-max items-center whitespace-nowrap will-change-transform"
        >
          {scrollLogos.map((logo, i) => (
            <div
              key={`${logo.alt}-${i}`}
              className="flex-shrink-0 flex items-center justify-center px-5 md:px-8"
              aria-hidden={i >= clientLogos.length ? true : undefined}
            >
              <Image
                src={logo.src}
                alt={i >= clientLogos.length ? "" : logo.alt}
                width={160}
                height={48}
                draggable={false}
                className={`w-auto object-contain opacity-50 hover:opacity-90 transition-opacity duration-500 pointer-events-auto ${
                  logo.wide
                    ? "h-[20px] md:h-[26px] max-w-[130px] md:max-w-[170px]"
                    : "h-[24px] md:h-[34px] max-w-[110px] md:max-w-[130px]"
                }`}
                style={logo.noFilter ? undefined : { filter: "brightness(0) invert(1)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
