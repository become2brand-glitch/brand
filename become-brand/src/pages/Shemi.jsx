import { useState, useRef, useEffect } from 'react';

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
  html, body { margin:0; padding:0; overflow:hidden; width:100%; height:100%; position:fixed; inset:0; overscroll-behavior:none; touch-action:manipulation; -webkit-text-size-adjust:100%; }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #0a0a0f; --surface: #13131a; --surface2: #1c1c26;
    --border: rgba(255,255,255,0.07); --accent: #E8357A; --accent2: #ff6fa3;
    --text: #f0f0f5; --text-dim: rgba(240,240,245,0.5); --text-muted: rgba(240,240,245,0.3);
    --user-bg: #E8357A; --alex-bg: #1c1824; --radius: 20px;
  }
  .sh-avatar,.sh-welcome-av,.sh-msg-avatar { background:url('https://become-brand.co.il/wp-content/uploads/2026/12/1796576189950_IMG_3074-225x300.jpg') center 22%/cover no-repeat !important; color:transparent !important; font-size:0 !important; }
    @keyframes shRootIn { from{opacity:0} to{opacity:1} }
  .shemi-root { font-family:'Heebo',sans-serif; background:var(--bg); color:var(--text); animation:shRootIn 0.4s ease;
    position:fixed; top:0; left:0; right:0; bottom:0; display:flex; flex-direction:column; overflow:hidden; direction:rtl; overscroll-behavior:none; max-width:100vw; }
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
  .sh-messages { flex:1; overflow-y:auto; overflow-x:hidden; -webkit-overflow-scrolling:touch; overscroll-behavior:none; min-width:0;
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
    color:var(--text-dim); font-family:'Heebo',sans-serif; font-size:13px; font-weight:500;
    padding:7px 14px; border-radius:20px; cursor:pointer; transition:all 0.2s; }
  .sh-chip:hover { background:rgba(232,53,122,0.15); border-color:rgba(232,53,122,0.4); color:#ff9ec0; }
  .sh-input-area { padding:12px 16px calc(16px + env(safe-area-inset-bottom,0px)); border-top:1px solid rgba(232,53,122,0.2);
    background:rgba(10,10,15,0.98); flex-shrink:0; box-shadow:0 -8px 24px rgba(0,0,0,0.5); }
  .sh-input-row { display:flex; gap:10px; align-items:flex-end; background:var(--surface2);
    border:1.5px solid rgba(232,53,122,0.3); border-radius:16px; padding:10px 10px 10px 16px;
    transition:border-color 0.2s; box-shadow:0 0 0 1px rgba(232,53,122,0.08); }
  .sh-input-row:focus-within { border-color:rgba(232,53,122,0.5); }
  .sh-input { flex:1; background:none; border:none; outline:none; color:var(--text);
    -webkit-text-fill-color:var(--text); font-family:'Heebo',sans-serif; font-size:16px; resize:none;
    max-height:120px; min-height:24px; line-height:1.5; direction:rtl; }
  .sh-input::placeholder { color:rgba(240,240,245,0.4); -webkit-text-fill-color:rgba(240,240,245,0.4); opacity:1; }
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
  const messagesEndRef = useRef(null);
  const messagesRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    const el = messagesRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);




  async function send(text) {
    const q = (text || input).trim();
    if (!q || isTyping) return;
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    const newHistory = [...historyRef.current, { role: 'user', content: q }];
    historyRef.current = newHistory;
    setMessages(prev => [...prev, { role: 'user', text: q }]);

    if (msgCount >= MAX_MSGS) {
      setMessages(prev => [...prev, { role: 'alex', text: `הגעת למגבלת ${MAX_MSGS} הודעות. רענן את הדף להמשך.` }]);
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
      const reply = data.text || data.error || 'אירעה שגיאה. נסה שוב.';
      historyRef.current = [...newHistory, { role: 'assistant', content: reply }];
      setMessages(prev => [...prev, { role: 'alex', text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'alex', text: 'אירעה שגיאה. נסה שוב.' }]);
      historyRef.current = historyRef.current.slice(0, -1);
    }

    setIsTyping(false);
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  function autoResize(e) {
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
    setInput(e.target.value);
  }

  return (
    <>
      <style>{css}</style>
      <div className="shemi-root">
        <header className="sh-header">
          <div className="sh-avatar">מ</div>
          <div className="sh-header-info">
            <h1>שמי מרדכי</h1>
            <p>יועץ אסטרטגי AI</p>
          </div>
          <span className="sh-badge">Beta</span>
        </header>

        <div className="sh-messages" ref={messagesRef}>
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
          <div ref={messagesEndRef} />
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
              placeholder={messages.length === 0 ? "שאל שאלה עסקית מפורטת ככל הניתן" : ""}
              rows={1}
              value={input}
              onChange={autoResize}
              onKeyDown={handleKey}
              onFocus={() => { setTimeout(() => window.scrollTo(0, 0), 0); setTimeout(() => window.scrollTo(0, 0), 350); }}
              onBlur={() => window.scrollTo(0, 0)}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
              enterKeyHint="send"
            />
            <button
              className="sh-send"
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
