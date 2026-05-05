import React, { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CheckCircle, Loader2 } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ full_name: "", phone: "", email: "", business_name: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const MAKE_WEBHOOK = "https://hook.eu2.make.com/97qugu5o8uqx8n5ha95k5jud6203891p";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.Lead.create(form);
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    fetch(MAKE_WEBHOOK, {
      method: "POST",
      mode: "no-cors",
      body: formData
    }).catch(() => {});
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="cta" className="py-16 md:py-[140px] px-6 md:px-12 bg-[#0d0d0d]">
      <div className="max-w-[1200px] mx-auto">
        {/* CTA headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-20">
          
          

          
          <h2
            className="font-black leading-[1.0] tracking-[-3px] text-white max-w-[800px]"
            style={{ fontSize: "clamp(28px, 5vw, 82px)" }}>
            
            מוכנים לקשר <span className="text-primary">רציני?</span>
          </h2>
          <p className="text-[18px] text-white/40 mt-6 max-w-[520px] leading-[1.75]">
            תשאירו פרטים כאן למטה ונבדוק יחד אם נוכל לעזור לכם לצמוח
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-[640px]">
          
          {submitted ?
          <div className="flex flex-col gap-5 py-16">
              <CheckCircle className="w-14 h-14 text-primary" />
              <h3 className="text-[32px] font-black text-white tracking-[-1px]">שלחנו! נחזור אליכם בהקדם.</h3>
              <p className="text-white/40 text-base">בדרך כלל חוזרים תוך כמה שעות.</p>
            </div> :

          <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                placeholder="שם מלא *"
                required
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 h-13 text-base" />
              
                <Input
                placeholder="טלפון *"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 h-13 text-base" />
              
              </div>
              <Input
              placeholder="שם העסק"
              value={form.business_name}
              onChange={(e) => setForm({ ...form, business_name: e.target.value })}
              className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 h-13 text-base" />
            
              <Textarea
              placeholder="ספרו לנו קצת על העסק — מה אתם מוכרים ומה התקציב החודשי לפרסום..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="bg-white/[0.06] border-white/10 text-white placeholder:text-white/25 min-h-[110px] text-base" />
            
              <Button
              type="submit"
              disabled={loading}
              className="w-full h-14 bg-primary hover:bg-primary/85 text-white font-bold text-[17px] rounded-xl transition-all shadow-[0_6px_32px_rgba(232,53,122,0.4)] hover:shadow-[0_8px_40px_rgba(232,53,122,0.6)]">
              
                {loading ?
              <Loader2 className="w-5 h-5 animate-spin" /> :

              "לשיחת ייעוץ ←"
              }
              </Button>
              <p className="text-[12px] text-white/25 text-center pt-1">
                מתאים לעסקים עם שווי עסקה גבוה בלבד
              </p>
            </form>
          }
        </motion.div>
      </div>
    </section>);

}