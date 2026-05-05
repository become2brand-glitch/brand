import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, Play } from "lucide-react";

const videos = [
  { id: "odCv0A06utQ" },
  { id: "KKVNnOrIv-M" },
  { id: "ldCnWDlPltA" },
  { id: "z5AdyJEaEmk" },
];

function VideoCard({ video }) {
  const thumb = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
  const url = `https://www.youtube.com/shorts/${video.id}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="aspect-[9/16] rounded-2xl overflow-hidden bg-black relative cursor-pointer group block"
    >
      <img
        src={thumb}
        alt="תמונת עדות"
        className="w-full h-full object-cover"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all" />
      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-primary/90 group-hover:bg-primary group-hover:scale-110 transition-all flex items-center justify-center shadow-[0_4px_24px_rgba(232,53,122,0.5)]">
          <Play className="w-7 h-7 text-white fill-white mr-[-2px]" />
        </div>
      </div>
    </a>
  );
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + videos.length) % videos.length);
  const next = () => setCurrent((c) => (c + 1) % videos.length);

  return (
    <section id="testimonials" className="bg-[#0d0d0d] py-24 md:py-[140px] px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-primary mb-5">
            עדויות לקוחות
          </div>
          <h2
            className="font-black leading-[1.05] tracking-[-2px] text-white mb-14"
            style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
          >
            מה אומרים עלינו<br />
            <span className="font-light text-white/40">הלקוחות שלנו.</span>
          </h2>

          {/* Mobile: carousel */}
          <div className="block md:hidden">
            <div className="max-w-[300px] mx-auto">
              <VideoCard video={videos[current]} />
            </div>
            <div className="flex items-center justify-center gap-4 mt-6">
              <button onClick={next} className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all">
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {videos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-1.5 rounded-full transition-all ${i === current ? "bg-primary w-4" : "bg-white/20 w-1.5"}`}
                  />
                ))}
              </div>
              <button onClick={prev} className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all">
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Desktop: 4 in a row */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4">
            {videos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}