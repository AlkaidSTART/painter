"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  {
    title: "Generate",
    description:
      "Type your vision. Our advanced models construct pixel-perfect artistry in seconds, interpreting nuance like never before.",
    color: "from-[#7C6CFF]/20 to-transparent",
    img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Remix",
    description:
      "Tweak compositions, alter lighting, and iterate flawlessly. Keep the essence, refine the details.",
    color: "from-[#6AA6FF]/20 to-transparent",
    img: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Share",
    description:
      "Export in ultra-high resolution. Publish to the community or embed instantly into your own workflow.",
    color: "from-gray-200/50 to-transparent",
    img: "https://images.unsplash.com/photo-1618005192384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
  },
];

export default function FeatureNarrative() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>(".feature-panel");

      panels.forEach((panel, i) => {
        // Blur and slide up text/image sections alongside scroll
        gsap.fromTo(
          panel,
          { opacity: 0, y: 80, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 85%", // when the top of the panel hits 85% of the viewport height
              end: "top 50%", // when the top of the panel hits 50%
              scrub: 1,
            },
          },
        );

        // Additional simple parallax effect on the image container inside
        const imgContainer = panel.querySelector(".img-parallax");
        if (imgContainer) {
          gsap.fromTo(
            imgContainer,
            { y: 30 },
            {
              y: -30,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      });
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="py-32 bg-[#FAFAFA]">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-6">
            A seamless workflow
          </h2>
          <p className="text-xl text-gray-500 font-light">
            We’ve removed the friction between imagination and reality.
          </p>
        </div>

        <div className="space-y-32">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`feature-panel flex flex-col md:flex-row gap-12 lg:gap-20 items-center ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Graphic Side */}
              <div
                className={`w-full md:w-1/2 aspect-square rounded-[2.5rem] bg-gradient-to-br ${feature.color} border border-gray-100 flex items-center justify-center p-8 relative overflow-hidden backdrop-blur-xl shadow-lg shadow-gray-200/20`}
              >
                <div className="img-parallax w-full h-full relative rounded-3xl overflow-hidden shadow-2xl border border-white/60">
                  <img
                    src={feature.img}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Text Narrative */}
              <div className="w-full md:w-1/2 space-y-6">
                <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm font-medium tracking-wide shadow-sm">
                  Step 0{idx + 1}
                </div>
                <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-lg text-gray-500 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
