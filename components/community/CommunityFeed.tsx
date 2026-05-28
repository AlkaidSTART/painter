"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Heart, Repeat, User } from "lucide-react";

// Mock data
const items = Array.from({ length: 15 }).map((_, i) => ({
  id: i,
  image: `https://picsum.photos/seed/${i + 100}/600/${Math.floor(Math.random() * 400 + 400)}`,
  prompt:
    "Beautiful aesthetic generated image showcasing stunning visuals and creative prompt engineering.",
  author: `Creator_${i}`,
  likes: Math.floor(Math.random() * 1000),
}));

function FeedCard({ item }: { item: (typeof items)[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!cardRef.current || !overlayRef.current || !contentRef.current)
        return;

      const overlay = overlayRef.current;
      const content = contentRef.current;

      gsap.set(overlay, { opacity: 0 });
      gsap.set(content, { y: 15, opacity: 0 });

      const tl = gsap
        .timeline({ paused: true })
        .to(overlay, {
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        })
        .to(
          content,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.3",
        );

      const onEnter = () => tl.play();
      const onLeave = () => tl.reverse();

      cardRef.current.addEventListener("mouseenter", onEnter);
      cardRef.current.addEventListener("mouseleave", onLeave);

      return () => {
        cardRef.current?.removeEventListener("mouseenter", onEnter);
        cardRef.current?.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: cardRef },
  );

  return (
    <div
      ref={cardRef}
      className="relative mb-6 break-inside-avoid rounded-[20px] overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-shadow duration-700 bg-white border border-gray-100/50"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt={item.prompt}
        className="w-full h-auto object-cover"
        loading="lazy"
      />

      {/* Gradient Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none"
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="absolute bottom-0 left-0 right-0 p-5 text-white pointer-events-none"
      >
        <p className="text-sm font-medium line-clamp-3 mb-4 leading-relaxed drop-shadow-md text-white/90">
          {item.prompt}
        </p>

        <div className="flex items-center justify-between pointer-events-auto">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium drop-shadow-md text-white/90">
              {item.author}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors border border-white/10">
              <Heart className="w-4 h-4" />
            </button>
            <button className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors border border-white/10">
              <Repeat className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CommunityFeed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Initial stagger animation for cards
      gsap.fromTo(
        ".feed-card-wrapper",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "all",
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="w-full max-w-[1400px] mx-auto px-4 py-8">
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
        {items.map((item) => (
          <div key={item.id} className="feed-card-wrapper break-inside-avoid">
            <FeedCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
