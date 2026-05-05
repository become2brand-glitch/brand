import React from "react";
import { motion } from "framer-motion";

const lines = [
"אתה כבר מפרסם.",
"אתה כבר משלם על לידים.",
"",
"אבל אין יציבות.",
"אין שליטה.",
"ואין זרימה קבועה של לקוחות.",
"",
"הלקוחות רואים אותך",
"ואז רואים עוד 5 מתחרים.",
"וסוגרים איתם."];


export default function PainSection() {
  return (
    <section className="bg-[#0d0d0d] py-16 md:py-[100px] px-6 md:px-12 border-t border-white/[0.06]">
      <div className="max-w-[760px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          
          

          
          <h2
            className="font-black leading-[1.05] tracking-[-2px] text-white mb-10"
            style={{ fontSize: "clamp(34px, 5vw, 62px)" }}>
            
            יש לך עסק טוב<br />
            <span className="text-white/40 font-light">הגיע הזמן שכולם ידעו עליו</span>
          </h2>

          <div className="space-y-5">
            {lines.map((line, i) =>
            line === "" ?
            <div key={i} className="h-4" /> :

            <motion.p
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`text-[22px] md:text-[26px] font-bold leading-[1.4] ${
              line.startsWith("אבל") || line.startsWith("ואין") || line.startsWith("וסוגרים") ?
              "text-white" :
              line.startsWith("אין") ?
              "text-white/80" :
              "text-white/45"}`
              }>
              
                  {line}
                </motion.p>

            )}
          </div>
        </motion.div>
      </div>
    </section>);

}