import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
{
  id: "1180830949",
  token: "6a8a0abeab"
},
{
  id: "1180830908",
  token: "f24e52724c"
},
{
  id: "1180830880",
  token: "7018a16db1"
},
{
  id: "1180825722",
  token: "42cc105c6c"
},
{
  id: "1180825639",
  token: "0fb61f4716"
},
{
  id: "1180825552",
  token: "29e752d600"
},
{
  id: "1180825673",
  token: "ab2aa2d782"
}];


export default function TestimonialsVideos() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => prev === 0 ? testimonials.length - 1 : prev - 1);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => prev === testimonials.length - 1 ? 0 : prev + 1);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="bg-[#0d0d0d] py-16 md:py-24 px-6 md:px-12 border-b border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16">
          
          <h2
            className="font-black tracking-[-2px] leading-[1.05] text-white"
            style={{ fontSize: "clamp(36px, 5vw, 62px)" }}>
            
            מה לקוחותינו<br />
            <span className="text-primary">אומרים עלינו</span>
          </h2>
          <p className="text-white/50 text-lg mt-4 max-w-[600px]">סרטונים קצרים מלקוחות שמספרים עלינו

          </p>
        </motion.div>

        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl overflow-hidden bg-black border border-white/10 mb-8 max-w-2xl mx-auto">
          
          <div className="w-full" style={{ height: '600px' }}>
            <iframe
              src={`https://player.vimeo.com/video/${current.id}?h=${current.token}`}
              width="100%"
              height="100%"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              style={{ display: 'block' }}>
            </iframe>
          </div>
        </motion.div>

        <div className="flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors font-bold text-sm">
            <ChevronLeft className="w-5 h-5" />
            הקודם
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) =>
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
              i === currentIndex ? "bg-primary w-8" : "bg-white/30 hover:bg-white/50"}`
              } />

            )}
          </div>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors font-bold text-sm">
            הבא
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center text-white/50 text-sm mt-6">
          {currentIndex + 1} מתוך {testimonials.length}
        </div>
      </div>
    </section>);

}