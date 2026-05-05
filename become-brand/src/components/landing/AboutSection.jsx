import React from "react";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#0d0d0d] py-12 md:py-[100px] px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
        className="max-w-[760px] mx-auto">
        
        <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-primary mb-10">
          קצת עלינו
        </div>

        <div className="space-y-6">
          <p className="text-[22px] md:text-[26px] font-medium text-white/35 leading-[1.6]">משרד פרסום ואסטרטגיה שיווקית המתמחה בבניית מערכי שיווק, קידום ופרסום לעסקים ונותני שירות

          </p>
          <p className="text-[22px] md:text-[26px] font-medium text-white/35 leading-[1.6]">
            מומחים באסטרטגיה עסקית ושיווקית עם ניסיון של שנים בליווי מאות עסקים לצמיחה מדידה.
          </p>
          <p
            className="font-black leading-[1.0] tracking-[-2px] text-white"
            style={{ fontSize: "clamp(34px, 5vw, 58px)" }}>
            
            הצלחה של לקוחות<br />
            היא <span className="text-primary">ההצלחה שלנו.</span>
          </p>
        </div>

        {/* Expertise bullets */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
          "מומחים בקידום ממומן בכל הפלטפורמות המובילות",
          "ניסיון בניהול של מאות קמפיינים ממירים בהיקף עשרות מיליוני שקלים",
          "ניסיון רב בעבודה עם בעלי מקצוע ונותני שירות בתחומים תחרותיים",
          "בניית אסטרטגיות שיווק מבוססות דאטה ותוצאות"].
          map((item, i) =>
          <div key={i} className="flex items-start gap-3">
              <span className="text-primary font-bold text-lg leading-none mt-0.5">·</span>
              <span className="text-[15px] text-white/55 leading-[1.6]">{item}</span>
            </div>
          )}
        </div>

        {/* Team cards */}
        <div className="mt-16 pt-10 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Shemi */}
          <a
            href="https://www.instagram.com/shemi_mordechai/"
            target="_blank"
            rel="noopener noreferrer"
            className="group no-underline block rounded-2xl border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.06] hover:border-primary/30 transition-all duration-300 p-7"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="text-[20px] font-extrabold text-white group-hover:text-primary transition-colors">שמי מרדכי</div>
                <div className="text-[12px] text-white/35 mt-0.5 font-medium tracking-wide">מנכ״ל ומייסד</div>
              </div>
              <div className="flex items-center gap-2 bg-primary/10 group-hover:bg-primary/20 transition-colors rounded-full px-3 py-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                <span className="text-[12px] font-bold text-primary">@shemi_mordechai</span>
              </div>
            </div>
            <div className="w-8 h-px bg-primary/40 mb-4" />
            <p className="text-[14px] text-white/45 leading-[1.75]">
              מומחה בייעוץ ואסטרטגיה עסקית. מאז העסק הראשון שלו ״Hermanos Bar״ בעיר מודיעין הקים עוד 3 עסקים וליווה מאות בעלי עסקים להצלחה ושינוי בחיים האישיים והעסקיים. יוצר הפודקאסט ״שיווק זה הכל״, בעל תעודת MASTER NLP ומרצה בנושאי עסקים, שיווק והתפתחות אישית.
            </p>
          </a>

          {/* Ariel */}
          <a
            href="https://www.instagram.com/ariel_ladany/"
            target="_blank"
            rel="noopener noreferrer"
            className="group no-underline block rounded-2xl border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.06] hover:border-primary/30 transition-all duration-300 p-7"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="text-[20px] font-extrabold text-white group-hover:text-primary transition-colors">אריאל לדני</div>
                <div className="text-[12px] text-white/35 mt-0.5 font-medium tracking-wide">מייסד שותף ואסטרטג</div>
              </div>
              <div className="flex items-center gap-2 bg-primary/10 group-hover:bg-primary/20 transition-colors rounded-full px-3 py-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                <span className="text-[12px] font-bold text-primary">@ariel_ladany</span>
              </div>
            </div>
            <div className="w-8 h-px bg-primary/40 mb-4" />
            <p className="text-[14px] text-white/45 leading-[1.75]">
              מומחה לאסטרטגיות שיווק ופרסום בעולם הדיגיטלי ובוגר תואר שני במנהל עסקים בהתמחות שיווק ומימון. בשנים האחרונות עזר למאות בעלי עסקים להכפיל ולשלש את הרווחיות שלהם ולמלא את היומן בלקוחות משלמים, בנה וליטש אלפי קמפיינים ממירים בהשקעת עשרות מיליוני שקלים.
            </p>
          </a>
        </div>
      </motion.div>
    </section>);

}