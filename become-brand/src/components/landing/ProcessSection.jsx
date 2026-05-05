import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    num: "שלב 01",
    title: "בניית אסטרטגיה",
    body: "בונים את התשתית למהלכי השיווק והפרסום דרך הבנה עמוקה של בעל העסק, אופי העסק וסוג קהל היעד.",
    items: ["בניית נרטיב שיווקי", "מסרים שיווקיים לקהל היעד", "הבנת אופי העסק והשוק"],
  },
  {
    num: "שלב 02",
    title: "הקמת תשתיות שיווקיות",
    body: "הקמת קמפיינים ממירים, יום צילום מקצועי, הפקת תוכן וכתיבה שיווקית לפרסומות.",
    items: ["יום צילום מקצועי — 8 סרטונים מוכנים", "הקמת קמפיינים ממירים", "כתיבה שיווקית למודעות", "עריכת תוכן על ידי עורך וידאו"],
  },
  {
    num: "שלב 03",
    title: "ניהול שוטף ואופטימיזציה",
    body: "הפרסום רץ בשיטת always on — אנחנו נמצאים בתהליך שיפור מתמיד דרך קבלת התוצאות והפידבק מהשטח.",
    items: ["אופטימיזציה ושיפור מתמשך", "שקיפות מלאה בנתונים", "שינויים מיידים בהתאם לתוצאות"],
  },
];

const diffs = [
  { title: "הסתכלות עסקית-אסטרטגית", body: "תכנון מסלול הצמיחה — הסתכלות כוללת ולא רק ניהול קמפיינים." },
  { title: "דגש על מדידה ושקיפות מלאה", body: "בקרה מלאה בנתונים — תדע בדיוק מה עובד ומה לא." },
  { title: "שינויים מיידים בהתאם לתוצאות בשטח", body: "מגיבים לתוצאות בזמן אמת — לא מחכים לדוח חודשי." },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 md:py-[120px] px-6 md:px-12 bg-white border-b border-border">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-primary mb-4">התהליך</div>
        <h2 className="font-black tracking-[-1.5px] mb-3" style={{ fontSize: "clamp(30px, 4vw, 48px)" }}>
          אז איך זה עובד?
        </h2>
        <p className="text-base text-muted-foreground max-w-[520px] leading-[1.7] mb-16">
          בונים לך מערך פרסום שמייצר זרם קבוע של פניות בכל חודש והופך מתעניינים ללקוחות — דרך חשיבה אסטרטגית ארוכת טווח עם יישום מדויק בשטח.
        </p>

        {/* Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-3 border-t border-border"
        >
          {steps.map((step, i) => (
            <div
              key={i}
              className={`py-8 md:py-10 md:pr-9 hover:bg-secondary transition-colors ${
                i > 0 ? "border-t md:border-t-0 md:border-r border-border" : ""
              }`}
            >
              <div className="text-[11px] font-bold tracking-[0.12em] text-primary uppercase mb-6">{step.num}</div>
              <div className="text-[22px] font-extrabold tracking-[-0.5px] mb-3.5">{step.title}</div>
              <div className="text-sm leading-[1.75] text-muted-foreground">{step.body}</div>
              <ul className="mt-4 flex flex-col gap-2 list-none">
                {step.items.map((item, j) => (
                  <li key={j} className="text-[13px] text-muted-foreground pr-4 relative leading-relaxed">
                    <span className="absolute right-0 text-primary font-bold">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Differentiators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border mt-16 rounded-xl overflow-hidden"
        >
          {diffs.map((diff, i) => (
            <div key={i} className="bg-white p-7">
              <div className="w-2 h-2 rounded-full bg-primary mb-4" />
              <div className="text-[15px] font-extrabold tracking-[-0.3px] mb-2">{diff.title}</div>
              <div className="text-[13px] text-muted-foreground leading-[1.65]">{diff.body}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}