import React from "react";
import { motion } from "framer-motion";

const numbers = [
  { value: "400", suffix: "+", label: "עסקים שליווינו", sub: "בתחומים שונים" },
  { value: "פי 5", suffix: "", label: "גידול בפניות", sub: "לעסקים מתאימים" },
  { value: "₪50M", suffix: "+", label: "תקציבי פרסום שנוהלו", sub: "בהצלחה" },
  { value: "30", suffix: " יום", label: "עד לתוצאות ראשונות", sub: "ממוצע ללקוח חדש" },
];

export default function ResultsSection() {
  return (
    <section id="results" className="bg-white border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-20 pb-16 border-b border-border">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="font-black tracking-[-2px] leading-[1.05] text-foreground"
            style={{ fontSize: "clamp(36px, 5vw, 68px)" }}
          >
            תוצאות שמדברות<br />
            <em className="not-italic text-primary">בעד עצמן.</em>
          </h2>
        </motion.div>
      </div>

      {/* Big numbers */}
      <div className="grid grid-cols-2 md:grid-cols-4">
        {numbers.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`px-6 md:px-10 py-14 transition-colors hover:bg-secondary ${i > 0 ? "border-r border-border" : ""}`}
          >
            <div
              className="font-black tracking-[-3px] leading-none text-foreground"
              style={{ fontSize: "clamp(44px, 5vw, 72px)" }}
            >
              {item.value}<span className="text-primary">{item.suffix}</span>
            </div>
            <div className="text-[14px] font-semibold text-muted-foreground mt-3 leading-relaxed">{item.label}</div>
            <div className="text-[12px] text-muted-foreground/50 mt-1 font-medium">{item.sub}</div>
          </motion.div>
        ))}
      </div>


    </section>
  );
}