import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    name: "ניהול קמפיינים ממומנים",
    body: "ניהול קמפיינים בפלטפורמות מטא (Facebook & Instagram) — הקמה מלאה, בניית אסטרטגיה שיווקית מותאמת, כתיבה שיווקית למודעות, תחזוקה ואופטימיזציה מתמשכת.",
  },
  {
    num: "02",
    name: "יום צילום מקצועי",
    body: "בניית אסטרטגיית תוכן וכתיבת תסריטים, צילום 8 סרטונים מוכנים, עריכה על ידי עורך וידאו, העלאה לרשתות החברתיות ולמערכת הפרסום.",
  },
  {
    num: "03",
    name: "כתיבה שיווקית",
    body: "כתיבה שיווקית למודעות, תסריטים לסרטונים ומסרים מדויקים לקהל היעד — קופי שממיר מתעניינים ללקוחות.",
  },
  {
    num: "04",
    name: "מערכת CRM",
    body: "הטמעת מערכת CRM לניהול הלידים והפניות, אף פניה לא נופלת בין הכיסאות.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-[140px] px-6 md:px-12 bg-[#f8f8f6] border-b border-border">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-primary mb-5">שירותים</div>
          <h2 className="font-black tracking-[-1.5px] mb-16" style={{ fontSize: "clamp(30px, 4vw, 52px)" }}>
            מעטפת שיווקית מלאה.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden"
        >
          {services.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white hover:bg-secondary transition-colors p-6 md:p-12"
            >
              <div className="text-[11px] font-black tracking-[0.16em] text-primary uppercase mb-5">{svc.num}</div>
              <div className="text-[22px] font-extrabold tracking-[-0.5px] mb-3 text-foreground">{svc.name}</div>
              <div className="text-[15px] leading-[1.7] text-muted-foreground">{svc.body}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}