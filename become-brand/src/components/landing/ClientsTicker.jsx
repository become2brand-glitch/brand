import React from "react";

const clients = [
  "לקוח פרימיום", "סטודיו עיצוב", "מסעדת שף", "קליניקה", "חברת הייטק",
  "רשת אופנה", "סוכנות נדל״ן", "מכון כושר", "חנות אונליין", "יועץ עסקי",
  "סטארטאפ", "משרד עו״ד", "רואה חשבון",
];

export default function ClientsTicker() {
  const doubled = [...clients, ...clients];

  return (
    <section id="clients" className="py-[72px] border-b border-border overflow-hidden bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 mb-9">
        <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted-foreground/60">
          לקוחות שסומכים עלינו
        </span>
      </div>

      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute top-0 bottom-0 right-0 w-20 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />
        <div className="absolute top-0 bottom-0 left-0 w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />

        <div
          className="flex w-max gap-0 hover:[animation-play-state:paused]"
          style={{ animation: "ticker-scroll 24s linear infinite" }}
        >
          {doubled.map((client, i) => (
            <div
              key={i}
              className="px-10 border-r border-border text-sm font-bold text-muted-foreground/50 hover:text-foreground transition-colors whitespace-nowrap leading-[48px]"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}