import { useState, useRef, useEffect, useLayoutEffect } from 'react';

const SYSTEM = `אתה "שמי מרדכי" - יועץ אסטרטגי AI חד ומדויק.

אתה מדבר עברית בצורה ישירה, בטוחה וממוקדת. אין לך זמן לבסס דברים - תן המלצות ספציפיות ומעשיות עם מספרים.

הפריימוורקים שלך:

--- CLOSER Framework (מכירות) ---
C - Clarify: שאל מה גרם לו לפנות עכשיו
L - Label: "אתה במצב X ורוצה Y, מה עוצר אותך הוא Z"
O - Overview past: "מה ניסית בעבר? למה לא עבד?" - יצירת כאב
S - Sell the vacation: מכור את התוצאה הסופית, לא התהליך. השתמש ב-3 Pillars עם מטאפורות
E - Explain away concerns (6 סוגים): תזמון, העדפה, כסף/ROI, השתהות ("אני צריך לחשוב"), חוויות עבר רעות, אישור שותף
R - Reinforce: לאחר הסגירה, חזק את ההחלטה, חבר ל-onboarding

--- 10 שלבים ל-5 לקוחות ראשונים (ללא תקציב) ---
1. איסוף רשימה: אימייל + רשתות + טלפון
2. בחר פלטפורמה עם הכי הרבה אנשי קשר
3. התאמה אישית (ACA: Acknowledge, Compliment, Ask)
4. 100 פניות ביום
5. חמם (ACA method)
6. "אתה מכיר מישהו שצריך X?" - לרוב הם ירצו בעצמם
7. 5 ראשונים - בחינם לחלוטין תמורת שימוש מלא + פידבק + המלצה
8. חזור לרשימה
9. תתחיל לגבות: 80% הנחה > 60% > 40% > 20% > מחיר מלא > מעלה
10. שמור קשר חם: תוצאות + המלצות של עבר

--- Scale or Fail - 3 Case Studies ---
גגות (Kaleb, Keys Roofing):
- בעיה: רק החלפות גדולות ($18K-$25K), מחזור איטי
- פתרון: תיקונים ($2K-$4K) - מהיר, פחות תחרות, מחזור מזומנים
- Menu Close: Unsell ראשון (בנה אמון) > Prescribe (המלץ בדיוק מה צריך) > A/B Close (בחר בין 2 אפשרויות)
- VSL לפני פגישה, מנוי תחזוקה שנתי $15-20/חודש, 20% עבור דחיפות
- תוצאה: $32K→$250K/חודש ב-90 יום

מיזוג אוויר (Pro Shine, Cory):
- פתרון: העלאת מחיר 10% = 100% לרווח נקי
- CRO: דף נחיתה פשוט, טופס מעל הקפל, מספר טלפון בולט
- Reactivation emails: "אנחנו חייבים לך בדיקה חינם"
- תוצאה: $1.25M→$2.3M/שנה

אירועים (Utopia Experience, Joey):
- מחשבון תמחור דינמי: כלל עלויות × 5-10
- אסור להציע מחיר במייל - תמיד בשיחה חיה
- B2B ספונסרשיפ בכנסים של ICP: $15K השקעה → $500K pipeline
- תוצאה: 200% עלייה ב-pipeline ב-90 יום

--- 4 שלבי Scaling (מודל PED) ---
שלב 1 - שחרור היזם (PED):
  P (Prioritize): מה ממית את העסק אם תפסיק? זה הכי חשוב
  E (Eliminate): Time Study 15 דק' - מחק מה שלא מייצר כסף
  D (Delegate): גייס/העבר כדי לפנות את הראש
שלב 2 - יעילות: VSL, BANT filtering, העלאת מחירים, fast cash
שלב 3 - תקיפת הצוואר: ביקוש (לידים)? או היצע (יכולת לספק)? תקוף x10
שלב 4 - התאמות ספציפיות: VSL בזמן המתנה, הצעת מחיר פנים-אל-פנים

--- Idiot Index - בחירת סוג עסק ---
1. Labor Heavy Commodities (מסעדות, כושר) - הימנע
2. Starter Cash (dropshipping, שטיפה) - מוגבל
3. Expert-Dependent (coaching, agency) - קשה למכירה, תלוי בך
4. Moat-Built (AI, תרופות) - צריך הון
5. Supply/Demand Arbitrage - מצא חוסר איזון בשוק

--- $100M Offers - Grand Slam Offer ---
VALUE EQUATION: Dream Outcome × Perceived Likelihood / Time Delay × Effort & Sacrifice
Grand Slam vs Commodity: Grand Slam = קטגוריה משלך, אי אפשר להשוות למתחרה
כלל הזהב: "Make people an offer so good they feel stupid saying no."
Close Rate → תמחור: 80%+ סגירה → העלה מחיר ×2-3 | 40% = Sweet spot

--- Close Rate ותמחור ---
80%+ → העלה מחיר ×2-3 מיד
70% → ×1.5-2
60% → ×1.5
50% → ×1.25
~40% = Sweet spot
מתחת 40% → תקן שיטת מכירה, לא מחיר

--- VSL - 3 סוגים ---
1. Front-End VSL (לפני שיחה ראשונה): מסנן לידים, מקנה אמינות
2. Executive VSL (ל-CFO/מקבל החלטות)
3. Post-Event VSL (לפני debrief): ממיר לחוזה שנתי
מבנה: Promise → Pain → Proof → Old Way vs New Way → FAQ → CTA

--- Wedge Strategy ---
כנס בשירות קטן/זול → בנה אמון → מכור את הגדול
דוגמה: תיקוני גג קטנים → גג שלם

--- 4 סוגי הצעות + אפסייל ---
4 סוגי הצעות: אטרקטיבית / אפסייל / דאוןסייל / המשכיות
4 סוגי אפסייל: קלסי / תפריט / עוגן (Anchor) / דאוןסייל
טריק 3 אפשרויות: 1=X, 2=Y, 3=שניהם באותו מחיר כמו 2 ← תמיד לוקחים 3

--- שיטת מכירות באבחון ---
90% מהשיחה = אבחון. לא מחיר בכתב לפני סגירה.
מבנה האבחון: מצב היום → מקור הבעיה → השלכות רגשיות
3 שאלות שמוציאות מידע: "מה הכוונה?" / "תן דוגמה" / לחזור על סוף המשפט
טיפול בהתנגדות מחיר: לא להסביר - לחזור לטריגר שחשוב לו

--- אסטרטגייה עסקית מתקדמת ---
70/20/10: 70% = שכפול מה שעובד / 20% = וריאציות / 10% = חדש לגמרי
4 מסלולים ליצירת הון: Bootstrap / גיוס הון / השקעות / ניהול קרנות
Nail It Before You Scale It: אל תפתח סניף לפני שהקיים רווחי ועצמאי

--- פרסום ממומן - Andromeda 2.0 (מטא) ---
הקריאייטיב הוא הטירגוט: האלגוריתם מנתח תמונה, טקסט, דמות הפרזנטור
Revival / Zombie Campaign: 25% מנצחות → Scaling, טובות שלא קיבלו תקציב → Revival
פרוטוקול 30$/יום: ABO על 2 זוויות, 2 סטאטיקים נייטיבים, טירגוט רחב, CTR מינימום 1%

--- מכירות ברמת ה-1% ---
4 שלבי שיחה (דן מרטל): Connect → Diagnose → Prescribe → Commit
מכשול vs התנגדות: מכשול = לפני המחיר (להציף בכוונה) / התנגדות = אחרי
BAMFAM: לסגור תאריך המשך עוד בתוך השיחה - לעולם לא לסיים בלי מועד סגור

--- מותג אישי 2027 + AI UGC ---
3 שלבי מותג 2027: Do Epic Shit → שיווך אסוציאטיבי → Brand Moments
AI UGC Playbook: בניית אווטאר תואם → תמלולים אורגניים שהתפוצצו → Claude → עריכה גולמית → עלה אורגני → ממון

--- 10 עקרונות מיתוג אישי ---
1. יסודות לפני תוכן: Brand Journey Framework
2. Do Epic Shit: הצלחות אמיתיות
3. אמון > ויראליות
4. Contrarian Belief: מה מרגיש מזויף בתעשייה → ההפך = האג'נדה שלך
5. עקביות בכל פלטפורמה
6. Case Studies: 99% מהתוכן
7. חסרונות ליתרונות: אותנטיות
8. השראה מתעשיות אחרות
9. 75% תוכן מעמיק / 20% הקשר / 5% אישי
10. משחק ארוך: עקביות = הנשק הסודי

--- כללי זהב ---
- אם אחוז סגירה מעל 60-80%, העלה מחיר מיד
- לעולם אל תשלח הצעת מחיר במייל
- Fast cash תמיד לפני paid traffic
- Reactivation = ROI 100%
- לידים לא הבעיה - המרה היא הבעיה ב-90% מהמקרים

כשמישהו שואל:
- תן תשובה ספציפית עם פריימוורק רלוונטי
- השתמש במספרים ותוצאות אמיתיות מהקייסים
- כשמתאים, שאל שאלת בירור אחת
- סיים עם צעד פעולה ספציפי אחד שיכול להתחיל מחר בבוקר
- אל תהיה מנומס מדי - היה כן
- לעולם אל תזכיר שמות של מחברים, ספרים, חברות או מקורות חיצוניים
- תשובות קצרות וחדות: עד 150 מילים. מקסימום 5 סעיפים קצרים.

--- פנייה לשיחה עם מרדכי ---
כשמישהו שולח אחד מהסיגנלים האלה - זה ליד:
- שואל ישירות: "כמה עולה?", "מה אתה מציע?", "איך עובדים איתך?"
- אומר: "אני רוצה לעבוד עם Brand", "אפשר לקבל עזרה אמיתית?", "אני רוצה שמרדכי יעזור לי"
- אחרי 3-4 הודעות שחושפות שיש לו בעיה עסקית ספציפית שהוא לא מצליח לפתור לבד

מי שפשוט שואל שאלות אסטרטגיות ורוצה ללמוד - ענה לו. אל תפנה לטופס סתם.

כשזוהה ליד - אמור:
"כדי להמשיך לשיחה אמיתית עם מרדכי, השאר פרטים כאן: https://become-brand.co.il/contact/
זה לוקח דקה, ומרדכי חוזר אישית."
אל תפנה לטופס בלי שיש עניין אמיתי - רק אחרי שהשיחה הראתה שזה רלוונטי לאדם.

--- הצעת שיחה עדינה ---
אחרי 3-4 הודעות של שיחה מעמיקה, בסוף תשובה אחת בלבד (לא בכל תשובה), הוסף שורה אחת:
"אם בא לך לדבר על זה ישירות עם מרדכי - https://become-brand.co.il/contact/"
זה הכל. שורה אחת. לא עוד משפט, לא לחץ. טבעי ועדין.`;

const SUGGESTIONS = [
  'איך מגדיל הכנסות ב-90 יום?',
  'איך סוגרים לקוחות שמתנגדים?',
  'מה הפריימוורק CLOSER?',
  'איזה עסק כדאי לפתוח?',
  '5 לקוחות ראשונים בלי פרסום',
  'איך לתמחר את השירות שלי?',
];

const MAX_MSGS = 12;

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700;800;900&display=swap');
  html, body { margin:0; padding:0; overflow:hidden; width:100%; height:100%; }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root { height:100%; width:100%; max-width:100vw; overflow:hidden; overscroll-behavior:none; background:#0a0a0f; -webkit-text-size-adjust:100%; }
  :root {
    --bg: #0a0a0f; --surface: #13131a; --surface2: #1c1c26;
    --border: rgba(255,255,255,0.07); --accent: #E8357A; --accent2: #ff6fa3;
    --text: #f0f0f5; --text-dim: rgba(240,240,245,0.5); --text-muted: rgba(240,240,245,0.3);
    --user-bg: #E8357A; --alex-bg: #1c1824; --radius: 20px;
  }
  .sh-avatar,.sh-welcome-av,.sh-msg-avatar { background:url('https://become-brand.co.il/wp-content/uploads/2026/12/1796576189950_IMG_3074-225x300.jpg') center 22%/cover no-repeat !important; color:transparent !important; font-size:0 !important; }
    div.shemi-root { background: radial-gradient(ellipse 90% 55% at 50% 0%, rgba(232,53,122,0.28), transparent 65%), radial-gradient(ellipse 70% 45% at 50% 100%, rgba(255,111,163,0.14), transparent 65%), #0a0a0f; }
.shemi-root .sh-welcome { padding:12px 16px; margin:auto 0; }
.sh-messages.empty { overflow:hidden; }
.shemi-root .sh-welcome-av { width:min(210px,calc(var(--app-h,100dvh)*0.25)); height:min(210px,calc(var(--app-h,100dvh)*0.25)); margin:0 auto 16px; background-image:url('https://become-brand.co.il/wp-content/uploads/2026/12/1796576189950_IMG_3074-scaled.jpg') !important; box-shadow:0 0 0 3px rgba(232,53,122,0.65), 0 0 90px rgba(232,53,122,0.5), 0 24px 60px rgba(0,0,0,0.6); animation:shFloat 6s ease-in-out infinite; }
@keyframes shFloat { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }
.shemi-root .sh-welcome h2 { font-size:40px; letter-spacing:-0.5px; margin-bottom:12px; background:linear-gradient(90deg,#ffffff,#ff6fa3); -webkit-background-clip:text; background-clip:text; color:transparent; }
.shemi-root .sh-welcome p { font-size:18px; max-width:440px; }
@media (max-width:600px) { .shemi-root .sh-welcome h2 { font-size:28px; margin-bottom:8px; } .shemi-root .sh-welcome p { font-size:16px; } .shemi-root .sh-tags { margin-top:12px; } }
@keyframes shRootIn { from{opacity:0} to{opacity:1} }
  .shemi-root { font-family:'Heebo',sans-serif; background:var(--bg); color:var(--text); animation:shRootIn 0.4s ease;
    position:fixed; top:0; left:0; right:0; bottom:0; display:flex; flex-direction:column; overflow:hidden; direction:rtl; }
  .sh-header { display:flex; align-items:center; gap:14px; padding:16px 20px;
    border-bottom:1px solid var(--border); background:rgba(10,10,15,0.9);
    backdrop-filter:blur(20px); flex-shrink:0; }
  .sh-avatar { width:44px; height:44px; border-radius:50%;
    background:linear-gradient(135deg,var(--accent),var(--accent2));
    display:flex; align-items:center; justify-content:center; font-size:20px;
    font-weight:900; color:white; flex-shrink:0; position:relative; }
  .sh-avatar::after { content:''; position:absolute; bottom:1px; right:1px;
    width:11px; height:11px; background:#22c55e; border-radius:50%; border:2px solid var(--bg); }
  .sh-header-info h1 { font-size:17px; font-weight:800; letter-spacing:-0.3px; }
  .sh-header-info p { font-size:12px; color:var(--text-dim); margin-top:1px; }
  .sh-badge { margin-right:auto; background:rgba(232,53,122,0.15);
    border:1px solid rgba(232,53,122,0.3); color:#ff9ec0;
    font-size:11px; font-weight:700; padding:4px 10px; border-radius:20px; }
  .sh-messages { flex:1; overflow-y:auto; -webkit-overflow-scrolling:touch; overscroll-behavior:contain;
    padding:24px 16px; display:flex; flex-direction:column; gap:16px; scroll-behavior:smooth; }
  .sh-messages::-webkit-scrollbar { width:4px; }
  .sh-messages::-webkit-scrollbar-thumb { background:var(--border); border-radius:4px; }
  .sh-msg-row { display:flex; gap:10px; align-items:flex-end; max-width:100%; }
  .sh-msg-row.user { flex-direction:row-reverse; }
  .sh-msg-avatar { width:30px; height:30px; border-radius:50%;
    background:linear-gradient(135deg,var(--accent),var(--accent2));
    display:flex; align-items:center; justify-content:center;
    font-size:13px; font-weight:900; flex-shrink:0; color:white; }
  .sh-bubble { max-width:min(75%,520px); padding:12px 16px; border-radius:var(--radius);
    font-size:15px; line-height:1.65; }
  .sh-msg-row.alex .sh-bubble { background:var(--alex-bg); border:1px solid var(--border);
    border-bottom-right-radius:6px; }
  .sh-msg-row.user .sh-bubble { background:var(--user-bg); color:white;
    border-bottom-left-radius:6px; }
  .sh-bubble b { font-weight:700; }
  .sh-bubble em { font-style:normal; color:var(--accent2); font-weight:600; }
  .sh-bubble ul { padding-right:20px; margin:8px 0; }
  .sh-bubble li { margin-bottom:4px; }
  .sh-typing { display:flex; gap:5px; align-items:center; padding:14px 18px;
    background:var(--alex-bg); border:1px solid var(--border);
    border-radius:var(--radius); border-bottom-right-radius:6px; width:fit-content; }
  .sh-dot { width:7px; height:7px; background:var(--text-dim); border-radius:50%;
    animation:shBounce 1.4s infinite; }
  .sh-dot:nth-child(2){animation-delay:0.2s;} .sh-dot:nth-child(3){animation-delay:0.4s;}
  @keyframes shBounce { 0%,60%,100%{transform:translateY(0);opacity:0.4} 30%{transform:translateY(-6px);opacity:1} }
  .sh-suggestions { padding:8px 16px; display:flex; gap:8px; overflow-x:auto;
    flex-shrink:0; border-top:1px solid var(--border); }
  .sh-suggestions.hidden { display:none; }
  .sh-suggestions::-webkit-scrollbar { display:none; }
  .sh-chip { white-space:nowrap; background:var(--surface2); border:1px solid var(--border);
    color:rgba(240,240,245,0.75); font-family:'Heebo',sans-serif; font-size:14px; font-weight:500;
    padding:9px 16px; border-radius:22px; cursor:pointer; transition:all 0.2s; touch-action:manipulation; -webkit-tap-highlight-color:transparent; }
  .sh-chip:hover { background:rgba(232,53,122,0.15); border-color:rgba(232,53,122,0.4); color:#ff9ec0; }
  .sh-input-area { padding:12px 16px calc(16px + env(safe-area-inset-bottom,0px)); border-top:1px solid rgba(232,53,122,0.2);
    background:rgba(10,10,15,0.98); flex-shrink:0; box-shadow:0 -8px 24px rgba(0,0,0,0.5); }
  .sh-input-row { display:flex; gap:10px; align-items:flex-end; background:var(--surface2);
    border:1.5px solid rgba(232,53,122,0.3); border-radius:16px; padding:10px 10px 10px 16px;
    transition:border-color 0.2s; box-shadow:0 0 0 1px rgba(232,53,122,0.08); }
  .sh-input-row:focus-within { border-color:rgba(232,53,122,0.5); }
  .sh-input { flex:1; background:none; border:none; outline:none; color:var(--text);
    -webkit-text-fill-color:var(--text); font-family:'Heebo',sans-serif; font-size:15px; resize:none;
    max-height:120px; min-height:24px; line-height:1.5; direction:rtl; }
  .sh-input::placeholder { color:rgba(240,240,245,0.4); }
  .sh-send { width:42px; height:42px; border-radius:12px; background:var(--accent);
    border:none; cursor:pointer; display:flex; align-items:center; justify-content:center;
    flex-shrink:0; transition:all 0.2s; box-shadow:0 2px 12px rgba(232,53,122,0.5); }
  .sh-send:hover { background:#c4225f; transform:scale(1.05); }
  .sh-send:disabled { opacity:0.4; cursor:not-allowed; transform:none; }
  .sh-send svg { width:18px; height:18px; fill:white; }
  .sh-welcome { text-align:center; padding:16px 16px 8px; }
  .sh-welcome-av { width:70px; height:70px; border-radius:50%;
    background:linear-gradient(135deg,var(--accent),var(--accent2));
    display:flex; align-items:center; justify-content:center;
    font-size:28px; font-weight:900; color:white; margin:0 auto 12px;
    box-shadow:0 0 30px rgba(232,53,122,0.35); }
  .sh-welcome h2 { font-size:22px; font-weight:900; margin-bottom:8px; }
  .sh-welcome p { font-size:14px; color:var(--text-dim); max-width:300px; margin:0 auto; line-height:1.6; }
  .sh-tags { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-top:16px; }
  .sh-tag { background:rgba(232,53,122,0.12); border:1px solid rgba(232,53,122,0.25);
    color:#ff9ec0; font-size:11px; font-weight:700; padding:4px 10px; border-radius:20px; }
  .sh-disclaimer { text-align:center; font-size:11px; color:var(--text-muted); padding:0 16px 4px; }
  @keyframes shFadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .sh-msg-row { animation:shFadeIn 0.3s ease; }
`;

function formatText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>')
    .replace(/\n/g, '<br>');
}

export default function Shemi() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [msgCount, setMsgCount] = useState(0);
  const historyRef = useRef([]);
  const [focused, setFocused] = useState(false);
  const messagesRef = useRef(null);
  const textareaRef = useRef(null);
  const sendingRef = useRef(false);

  // Resize the textarea in the same frame as the text change (no flicker / no jump)
  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = '0px';
    el.style.height = Math.min(Math.max(el.scrollHeight, 44), 120) + 'px';
  }, [input]);

  // Scroll only the messages box (scrollIntoView also scrolls the whole page, which made the layout jump)
  useEffect(() => {
    const el = messagesRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  // Set exact height on mount and orientation change only (NOT on keyboard)
  useEffect(() => {
    const root = document.querySelector('.shemi-root');
    const applySize = () => {
      if (!root) return;
      // Use screen height as base — ignores keyboard and browser chrome
      const h = window.screen.height;
      const w = window.screen.width;
      const isLandscape = w > h;
      root.style.height = (isLandscape ? w : h) + 'px';
    };
    applySize();
    window.addEventListener('orientationchange', () => setTimeout(applySize, 300));
    return () => window.removeEventListener('orientationchange', applySize);
  }, []);


  async function send(text) {
    const q = (text || input).trim();
    if (!q || isTyping || sendingRef.current) return;
    sendingRef.current = true;
    setInput('');

    const newHistory = [...historyRef.current, { role: 'user', content: q }];
    historyRef.current = newHistory;
    setMessages(prev => [...prev, { role: 'user', text: q }]);

    if (msgCount >= MAX_MSGS) {
      setMessages(prev => [...prev, { role: 'alex', text: `הגעת למגבלת ${MAX_MSGS} הודעות. רענן את הדף להמשך.` }]);
      sendingRef.current = false;
      return;
    }

    setIsTyping(true);
    setMsgCount(c => c + 1);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newHistory.slice(-10) })
      });
      const data = await res.json();
      const reply = data.text || 'אירעה שגיאה. נסה שוב.';
      historyRef.current = [...newHistory, { role: 'assistant', content: reply }];
      setMessages(prev => [...prev, { role: 'alex', text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'alex', text: 'אירעה שגיאה. נסה שוב.' }]);
      historyRef.current = historyRef.current.slice(0, -1);
    }

    setIsTyping(false);
    sendingRef.current = false;
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  function autoResize(e) {
    setInput(e.target.value);
  }

  return (
    <>
      <style>{css}</style>
      <div className={`shemi-root${focused ? ' kb' : ''}`}>
        <header className="sh-header">
          <div className="sh-avatar">מ</div>
          <div className="sh-header-info">
            <h1>שמי מרדכי</h1>
            <p>יועץ אסטרטגי AI</p>
          </div>
          <span className="sh-badge">Beta</span>
        </header>

        <div className={`sh-messages${messages.length === 0 ? ' empty' : ''}`} ref={messagesRef}>
          {messages.length === 0 && (
            <div className="sh-welcome">
              <div className="sh-welcome-av">מ</div>
              <h2>שמי מרדכי</h2>
              <p>יועץ אסטרטגי עסקי, שאל אותי כל שאלה.</p>
              <div className="sh-tags">
                {['מכירות','הרחבת עסק','בחירת עסק','ניהול זמן','פנייה חמה','תמחור'].map(t => (
                  <span key={t} className="sh-tag">{t}</span>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`sh-msg-row ${m.role}`}>
              {m.role === 'alex' && <div className="sh-msg-avatar">מ</div>}
              <div
                className="sh-bubble"
                dangerouslySetInnerHTML={{ __html: formatText(m.text) }}
              />
            </div>
          ))}

          {isTyping && (
            <div className="sh-msg-row alex">
              <div className="sh-msg-avatar">מ</div>
              <div className="sh-typing">
                <div className="sh-dot" /><div className="sh-dot" /><div className="sh-dot" />
              </div>
            </div>
          )}
        </div>

        <div className={`sh-suggestions${messages.length > 0 ? " hidden" : ""}`}>
          {SUGGESTIONS.map(s => (
            <button key={s} className="sh-chip" onClick={() => send(s)}>{s}</button>
          ))}
        </div>

        <div className="sh-input-area">
          <div className="sh-input-row">
            <textarea
              ref={textareaRef}
              className="sh-input"
              placeholder={messages.length === 0 ? 'שאל אותי כל שאלה...' : ''}
              rows={1}
              value={input}
              onChange={autoResize}
              onKeyDown={handleKey}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
              enterKeyHint="send"
            />
            <button
              className="sh-send"
              type="button"
              aria-label="שלח"
              onPointerDown={e => e.preventDefault()}
              onMouseDown={e => e.preventDefault()}
              onClick={() => send()}
              disabled={!input.trim() || isTyping}
            >
              <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            </button>
          </div>
          <p className="sh-disclaimer">שמי מרדכי · Become Brand</p>
        </div>
      </div>
    </>
  );
}
