import React from "react";
import { motion } from "framer-motion";

const blocks = [
{
  num: "01",
  title: "אסטרטגיה",
  body: "מסר מדויק שמבדל אותך מהשוק ומדבר ישירות לקהל שמוכן לשלם."
},
{
  num: "02",
  title: "תוכן",
  body: "תוכן שגורם ללקוחות לעצור, להתעניין, ולרצות לדעת עוד."
},
{
  num: "03",
  title: "פרסום",
  body: "קמפיינים ממומנים שמביאים פניות בפועל — לא חשיפות, לא לייקים."
},
{
  num: "04",
  title: "מערכת",
  body: "תהליך שמוביל את הלקוח מהמודעה הראשונה עד לסגירה."
}];


export default function SolutionSection() {
  return (
    <section id="solution" className="bg-white px-6 py-12 md:py-[100px] md:px-12 border-b border-border">
     <div className="max-w-[1200px] mx-auto">
       <motion.div
         initial={{ opacity: 0, y: 50 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.15 }}
         transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
         className="mb-8 md:mb-10">
          
          
          <h2
            className="font-black leading-[1.05] tracking-[-2px] text-foreground max-w-[700px]"
            style={{ fontSize: "clamp(34px, 5vw, 62px)" }}>
            
            אנחנו לא מנהלים קמפיינים.<br />
            <span className="text-primary">אנחנו בונים מערכת.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden">
          
          {blocks.map((block, i) =>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white hover:bg-secondary transition-colors p-6 md:p-12 group">
            
              <div className="text-[11px] font-black tracking-[0.16em] text-primary uppercase mb-6">
                {block.num}
              </div>
              <div className="text-[28px] md:text-[32px] font-black tracking-[-1px] text-foreground mb-4 leading-none">
                {block.title}
              </div>
              <div className="text-base text-muted-foreground leading-[1.75] max-w-[380px]">
                {block.body}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}