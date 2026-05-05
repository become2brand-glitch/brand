import React from "react";
import { motion } from "framer-motion";
import ParticleCanvas from "./ParticleCanvas";

const stats = [
{ value: "400", suffix: "+", label: "עסקים שליווינו" },
{ value: "₪50M", suffix: "+", label: "תקציבי פרסום בוצעו" },
{ value: "100", suffix: "%", label: "מיקוד בתוצאות מדידות" }];


export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-[#0d0d0d] text-white pt-[120px] pb-12 px-6 md:px-12">
      <ParticleCanvas />

      {/* Glowing orbs */}
      <div
        className="absolute top-[-120px] left-[10%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(232,53,122,0.15) 0%, transparent 65%)",
          animation: "float-orb-1 8s ease-in-out infinite"
        }} />
      
      <div
        className="absolute bottom-[-80px] right-[5%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(232,53,122,0.1) 0%, transparent 65%)",
          animation: "float-orb-2 11s ease-in-out infinite"
        }} />
      

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-white/50 mb-4">
          
          <span
            className="w-1.5 h-1.5 rounded-full bg-primary"
            style={{ animation: "blink-dot 2s ease-in-out infinite" }} />
          
          משרד פרסום ואסטרטגיה שיווקית
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-black leading-[0.95] tracking-[-4px]"
          style={{ fontSize: "clamp(52px, 8vw, 110px)" }}>
          
          מותג<br />
          <span className="font-light">לא</span> בונים<br />
          <span className="text-primary">לבד.</span>
        </motion.h1>

        {/* Sub row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 md:gap-10 mt-6 pb-10 border-b border-white/[0.08]">
          
          <p className="text-[17px] leading-[1.75] text-white/55 max-w-[460px]">בונים לך מערך פרסום שמייצר זרם קבוע של פניות
 דרך ייעוץ ואסטרטגיה, יצירת תוכן ופרסום ממומן


          </p>
          <div className="flex gap-3 items-center shrink-0">
            <button
              onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/85 text-white font-bold text-base px-8 py-4 rounded-lg transition-all shadow-[0_4px_24px_rgba(232,53,122,0.28)] hover:-translate-y-0.5">
              לשיחת ייעוץ
            </button>
            <button
              onClick={() => document.getElementById("solution")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 text-white/60 hover:text-white font-semibold text-[15px] px-5 py-4 rounded-lg border border-white/15 hover:border-white/50 transition-all">
              איך זה עובד
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-3 py-6">
          
          {stats.map((stat, i) =>
          <div
            key={i}
            className={`${i < stats.length - 1 ? "border-l border-white/10 ml-4 md:ml-10" : ""} pr-4 md:pr-10`}>
            
              <div className="font-black tracking-[-1px] md:tracking-[-2px] leading-none text-white" style={{ fontSize: "clamp(22px, 5vw, 52px)" }}>
                {stat.value}<em className="not-italic text-primary">{stat.suffix}</em>
              </div>
              <div className="text-[11px] md:text-[13px] text-white/[0.38] mt-1.5 font-medium">{stat.label}</div>
            </div>
          )}
        </motion.div>
      </div>
    </section>);

}