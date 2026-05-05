import React from "react";
import { motion } from "framer-motion";

const fits = [
"עסקים עם שווי עסקה גבוה",
"מי שרוצה לגדול ויש לו יכולת לקלוט לקוחות",
"מי שמוכן להשקיע בפרסום ברצינות",
"עסקים שרוצים מערכת — לא קסמים"];

const notFits = [
"עסקים בלי תקציב פרסום",
"מי שמחפש תוצאות בלי תהליך",
"עסקים עם שווי עסקה נמוך"];

export default function FitSection() {
  return (
    <section className="bg-white py-8 md:py-16 px-6 md:px-12 border-b border-border">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>

          <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-primary mb-3">
            למי זה מתאים
          </div>
          <h2
            className="font-black leading-[1.05] tracking-[-2px] text-foreground mb-6"
            style={{ fontSize: "clamp(30px, 4vw, 54px)" }}>
            <span className="text-primary">לבעלי עסקים שמוכנים לעשות הכל כדי להצליח.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden">
            {/* Fit */}
            <div className="bg-white p-5 md:p-10">
              <div className="text-[13px] font-black tracking-[0.1em] uppercase text-foreground mb-4">
                מתאים
              </div>
              <ul className="space-y-4">
                {fits.map((item, i) =>
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-4">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span className="text-[18px] font-medium text-foreground leading-[1.4]">{item}</span>
                  </motion.li>
                )}
              </ul>
            </div>

            {/* Not fit */}
            <div className="bg-[#fafaf9] p-5 md:p-10 border-t md:border-t-0 md:border-r border-border">
              <div className="text-[13px] font-black tracking-[0.1em] uppercase text-muted-foreground/50 mb-4">
                לא מתאים
              </div>
              <ul className="space-y-4">
                {notFits.map((item, i) =>
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-4">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-muted-foreground/25 shrink-0" />
                    <span className="text-[18px] text-muted-foreground leading-[1.4]">{item}</span>
                  </motion.li>
                )}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}