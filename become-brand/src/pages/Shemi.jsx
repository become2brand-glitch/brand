import { useState, useRef, useEffect, useLayoutEffect } from 'react';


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
    height:var(--app-h,100dvh); width:100%; max-width:100vw; display:flex; flex-direction:column; overflow:hidden; direction:rtl; }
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
  .sh-messages { flex:1; min-height:0; overflow-y:auto; overflow-x:hidden; padding:24px 16px;
    display:flex; flex-direction:column; gap:16px; -webkit-overflow-scrolling:touch; overscroll-behavior:contain; }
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
  .sh-suggestions { padding:10px 16px; display:flex; gap:8px; overflow-x:auto; overscroll-behavior-x:contain;
    flex-shrink:0; border-top:1px solid var(--border); }
  .sh-suggestions::-webkit-scrollbar { display:none; }
  .sh-chip { white-space:nowrap; background:var(--surface2); border:1px solid var(--border);
    color:rgba(240,240,245,0.75); font-family:'Heebo',sans-serif; font-size:14px; font-weight:500;
    padding:9px 16px; border-radius:22px; cursor:pointer; transition:all 0.2s; touch-action:manipulation; -webkit-tap-highlight-color:transparent; }
  .sh-chip:hover { background:rgba(232,53,122,0.15); border-color:rgba(232,53,122,0.4); color:#ff9ec0; }
  .sh-input-area { padding:10px 12px calc(10px + env(safe-area-inset-bottom)); border-top:1px solid var(--border);
    background:var(--bg); flex-shrink:0; }
  .sh-input-row { display:flex; gap:8px; align-items:flex-end; background:var(--surface2);
    border:1.5px solid rgba(255,255,255,0.14); border-radius:26px; padding:5px 8px 5px 5px; min-height:54px;
    transition:border-color 0.2s, box-shadow 0.2s; }
  .sh-input-row:focus-within { border-color:rgba(232,53,122,0.75); box-shadow:0 0 0 3px rgba(232,53,122,0.16); }
  .sh-input { flex:1; min-width:0; background:transparent; border:none; outline:none; color:#f0f0f5;
    -webkit-text-fill-color:#f0f0f5; caret-color:#ff6fa3; opacity:1; -webkit-appearance:none; appearance:none; border-radius:0;
    font-family:'Heebo',sans-serif; font-size:16px; resize:none;
    max-height:120px; min-height:44px; padding:10px 14px; line-height:1.5; direction:rtl; color-scheme:dark; display:block; }
  .sh-input::placeholder { color:rgba(240,240,245,0.5); }
  .sh-send { width:44px; height:44px; border-radius:50%; background:var(--accent);
    border:none; cursor:pointer; display:flex; align-items:center; justify-content:center;
    flex-shrink:0; transition:background 0.2s, opacity 0.2s, transform 0.1s; touch-action:manipulation; -webkit-tap-highlight-color:transparent; }
  .sh-send:active:not(:disabled) { transform:scale(0.92); }
  @media (hover:hover) { .sh-send:hover:not(:disabled) { background:#c4225f; } }
  .sh-send:disabled { opacity:0.35; cursor:default; }
  .sh-send svg { width:20px; height:20px; fill:white; transform:scaleX(-1); }
  .shemi-root.kb .sh-tags { display:none; }
  @media (max-width:600px) { .sh-disclaimer { display:none; } }
  .sh-welcome { text-align:center; padding:32px 16px; }
  .sh-welcome-av { width:80px; height:80px; border-radius:50%;
    background:linear-gradient(135deg,var(--accent),var(--accent2));
    display:flex; align-items:center; justify-content:center;
    font-size:32px; font-weight:900; color:white; margin:0 auto 16px;
    box-shadow:0 0 40px rgba(232,53,122,0.35); }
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

  // Keep the app exactly as tall as the visible area, so the on-screen keyboard never covers the input
  useEffect(() => {
    const vv = window.visualViewport;
    const root = document.documentElement;
    const update = () => {
      const h = Math.min(window.innerHeight, vv ? vv.height : window.innerHeight);
      root.style.setProperty('--app-h', Math.round(h) + 'px');
      if (window.scrollY || (vv && vv.offsetTop)) window.scrollTo(0, 0);
      const el = messagesRef.current;
      if (el && document.activeElement === textareaRef.current) el.scrollTop = el.scrollHeight;
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    if (vv) { vv.addEventListener('resize', update); vv.addEventListener('scroll', update); }
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      if (vv) { vv.removeEventListener('resize', update); vv.removeEventListener('scroll', update); }
      root.style.removeProperty('--app-h');
    };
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

        {messages.length === 0 && (
          <div className="sh-suggestions">
            {SUGGESTIONS.map(s => (
              <button key={s} className="sh-chip" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}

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
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              enterKeyHint="send"
              autoComplete="off"
              aria-label="הקלד שאלה"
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
