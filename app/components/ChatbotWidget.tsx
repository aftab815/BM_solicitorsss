import React, { useEffect, useRef, useState } from 'react';
import logo from '../../imports/image-2.png';

type Msg = { from: 'bot' | 'user'; text: string };

const mainQuestions = [
  { key: 'about', label: '🏢 About Our Company' },
  { key: 'services', label: '🛠️ Our Services' },
  { key: 'team', label: '👥 Meet the Team' },
  { key: 'contact', label: '📞 Contact Information' },
  { key: 'careers', label: '💼 Career Opportunities' },
  { key: 'chairman', label: '👔 Chairman' },
  { key: 'pricing', label: '💰 Pricing & Plans' },
  { key: 'custom', label: '🔧 Custom Solutions' }
];

const relatedMap: Record<string, string[]> = {
  about: ['founded', 'location', 'awards'],
  services: ['pricing', 'delivery', 'custom'],
  team: ['chairman', 'teamsize', 'join'],
  contact: ['email', 'phone', 'hours'],
  careers: ['apply', 'openings', 'internship'],
  chairman: ['background', 'experience', 'contact'],
  pricing: ['discounts', 'estimates', 'contact'],
  custom: ['process', 'timeline', 'contact']
};

const KB: Record<string, string> = {
  about: 'We are BM Solicitor (Pvt) Limited, providing expert legal services across corporate, property, and litigation practice areas.',
  services: 'We offer Corporate Law, Property & Conveyancing, Litigation, Regulatory Advisory and Project Advisory services.',
  team: 'Our team contains skilled solicitors and advisors led by our Chairman.',
  contact: 'Address: Punjab, Pakistan\nPhone: +92 324 7800007\nEmail: info@bmsolicitors.example',
  careers: 'We hire legal professionals and support staff. Send CV to careers@bmsolicitors.example',
  chairman: 'Chairman: Syed Shabi ul Hassan Bukhari — seasoned legal professional with decades of experience.',
  pricing: 'Pricing is project-based. Contact us for a tailored quote.',
  custom: 'We build custom solutions tailored to client needs.',
  founded: 'Founded with a mission to provide dependable legal services across sectors.',
  location: 'Headquartered in Punjab, Pakistan with regional partnerships.',
  awards: 'Recognized for client service and successful project advisory.',
  delivery: 'We follow clear timelines and keep clients updated throughout the project lifecycle.',
  email: 'info@bmsolicitors.example',
  phone: '+92 324 7800007',
  hours: 'Mon–Fri, 9AM–6PM',
  apply: 'Send your CV to careers@bmsolicitors.example or apply via Careers page.',
  openings: 'Openings vary; contact HR for current positions.',
  internship: 'We offer internships; email internships@bmsolicitors.example'
};

export function ChatbotWidget(): JSX.Element {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [suggestions, setSuggestions] = useState<Array<{ type: 'key' | 'text'; id: string; label: string }>>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const bodyRef = useRef<HTMLDivElement | null>(null);

  // auto-scroll
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, typing, suggestions]);

  // open behaviour: show main suggestions immediately
  useEffect(() => {
    if (open) {
      // show a professional welcome message then suggestions on the left
      setMessages([{ from: 'bot', text: "👋 Welcome to BM's Assistant — professional legal support at your service. Choose any question below to get started." }]);
      setTyping(false);
      setSuggestions(mainQuestions.map(m => ({ type: 'key', id: m.key, label: m.label })));
    }
  }, [open]);

  function addMessage(from: Msg['from'], text: string) {
    setMessages(m => [...m, { from, text }]);
  }

  function prettifyKey(k: string) {
    const found = mainQuestions.find(m => m.key === k);
    if (found) return found.label;
    return k.charAt(0).toUpperCase() + k.slice(1);
  }

  function handleSuggestionClick(item: { type: 'key' | 'text'; id: string; label: string }) {
    setSuggestions([]);
    addMessage('user', item.label);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      if (item.type === 'key') {
        const reply = KB[item.id] || 'Sorry, I do not have details on that right now.';
        addMessage('bot', reply);
        const rel = relatedMap[item.id] || [];
        const relSuggestions = rel.map(r => ({ type: 'key' as const, id: r, label: prettifyKey(r) }));
        setTimeout(() => setSuggestions(relSuggestions.length ? relSuggestions : mainQuestions.map(m => ({ type: 'key' as const, id: m.key, label: m.label }))), 300);
      } else {
        // custom text: reply and include WhatsApp CTA
        const reply = `Thanks — we've received your message. To continue this conversation on WhatsApp, tap the link below.`;
        addMessage('bot', reply);
        const waText = encodeURIComponent(`${item.label} \n\n-- Lead from website`);
        const waLink = `https://wa.me/03247800007?text=${waText}`;
        addMessage('bot', `Open WhatsApp: ${waLink}`);
        setTimeout(() => setSuggestions([
          { type: 'text' as const, id: 'repeat', label: item.label },
          ...mainQuestions.map(m => ({ type: 'key' as const, id: m.key, label: m.label }))
        ]), 300);
      }
    }, 1000 + Math.random() * 400);
  }

  // close on outside click
  useEffect(() => {
    function onDocClick() {
      if (open) setOpen(false);
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [open]);

  return (
    <div className="bm-root" style={{ position: 'fixed', right: 18, bottom: 18, zIndex: 60 }} onClick={e => e.stopPropagation()}>
      {open && (
        <div className="bm-window" role="dialog" aria-label="BM Assistant">
          <div className="bm-header">
            <div className="bm-brand">
              <div className="bm-logo">BM</div>
              <div>
                <div className="bm-title">BM's Assistant</div>
                <div className="bm-sub">Online • Typically replies instantly</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <a href="https://wa.me/03247800007" target="_blank" rel="noreferrer" title="WhatsApp" className="bm-wa">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.52 3.478A11.955 11.955 0 0012 0C5.373 0 .043 5.33.043 11.958c0 2.11.55 4.177 1.596 6.007L0 24l6.192-1.62A11.92 11.92 0 0012 23.916c6.627 0 11.958-5.33 11.958-11.958 0-3.2-1.245-6.2-3.438-8.48z" fill="#25D366"/><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.149-.672.149-.198.297-.767.967-.94 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.885-.788-1.48-1.761-1.653-2.058-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.372-.025-.52-.074-.149-.672-1.62-.92-2.218-.242-.58-.487-.5-.672-.51l-.573-.01c-.198 0-.52.074-.793.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.077 4.487  .709.306 1.26.489 1.691.626.71.226 1.357.194 1.869.118.57-.085 1.758-.72 2.006-1.413.248-.692.248-1.286.173-1.413-.074-.128-.272-.198-.57-.347z" fill="#fff"/></svg>
              </a>
              <button className="bm-close" onClick={() => setOpen(false)} aria-label="Close">✕</button>
            </div>
          </div>

          <div ref={bodyRef} className="bm-body">
            {suggestions.length > 0 && (
              <div className="bm-suggestions">
                {suggestions.map(s => (
                  <button key={s.id + s.type} className={`bm-suggest ${s.type === 'key' ? '' : 'primary'}`} onClick={() => handleSuggestionClick(s)}>{s.label}</button>
                ))}
              </div>
            )}

            <div className="bm-messages">
              {messages.map((m, i) => (
                <div key={i} className={`bm-msg ${m.from === 'user' ? 'user' : 'bot'}`}>
                  <div style={{ whiteSpace: 'pre-wrap' }}>{m.text}</div>
                </div>
              ))}

              {typing && (
                <div className="bm-typing">
                  <div className="bm-typing-bubble">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </div>
                </div>
              )}
            </div>

            <div className="bm-input-row">
              <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type your message..." className="bm-input" onKeyDown={e => { if (e.key === 'Enter' && input.trim()) { handleSuggestionClick({ type: 'text', id: 'custom', label: input.trim() }); setInput(''); } }} />
              <button onClick={() => { if (input.trim()) { handleSuggestionClick({ type: 'text', id: 'custom', label: input.trim() }); setInput(''); } }} className="bm-send">Send</button>
            </div>
          </div>
        </div>
      )}

      <button aria-label="Open chat" title="BM's Assistant" onClick={e => { e.stopPropagation(); setOpen(o => !o); }} className="bm-launcher">
        <svg width="40" height="40" viewBox="0 0 24 24" className="launcher-logo" xmlns="http://www.w3.org/2000/svg" fill="none"><rect width="24" height="24" rx="4" fill="#fff"/><path d="M7 10v1a1 1 0 001 1h8a1 1 0 001-1v-1" stroke="#111" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round"/><rect x="8" y="5" width="8" height="3" rx="1" fill="#111"/><circle cx="9.2" cy="12.6" r="0.8" fill="#111"/><circle cx="14.8" cy="12.6" r="0.8" fill="#111"/></svg>
      </button>

      <style>{`
        .bm-window{position:absolute;right:0;bottom:96px;width:380px;height:520px;max-width:94vw;max-height:78vh;border-radius:14px;overflow:hidden;box-shadow:0 24px 60px rgba(2,6,23,0.35);display:flex;flex-direction:column;background:#fff;font-family:Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial}
        .bm-header{display:flex;align-items:center;justify-content:space-between;padding:14px;background:linear-gradient(90deg,#0f172a 0%,#071033 100%);color:#fff}
        .bm-brand{display:flex;gap:12px;align-items:center}
        .bm-logo{width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#06b6d4,#7c3aed);display:grid;place-items:center;font-weight:800;color:#fff;font-size:14px;box-shadow:0 6px 18px rgba(3,7,18,0.4)}
        .bm-title{font-weight:700}
        .bm-sub{font-size:12px;color:rgba(255,255,255,0.85)}
        .bm-wa{width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#25D366;box-shadow:0 6px 18px rgba(37,211,102,0.18);border:0}
        .bm-close{background:transparent;border:0;color:rgba(255,255,255,0.9);font-size:18px;cursor:pointer}
        .bm-body{flex:1;background:#f8fafc;padding:14px;overflow-y:auto;display:flex;flex-direction:column;gap:12px}
        .bm-suggestions{display:flex;flex-wrap:wrap;gap:8px;align-self:flex-start;margin-bottom:4px}
        .bm-suggest{padding:8px 14px;border-radius:999px;border:1px solid #e6e8eb;background:#fff;cursor:pointer;font-weight:600;transition:transform .14s ease,box-shadow .14s ease}
        .bm-suggest:hover{transform:translateY(-4px);box-shadow:0 8px 20px rgba(2,6,23,0.06)}
        .bm-suggest.primary{background:linear-gradient(90deg,#06b6d4,#06b6d4);color:#fff;border:0}
        .bm-messages{display:flex;flex-direction:column;gap:10px}
        .bm-msg{padding:10px 14px;border-radius:12px;max-width:82%;box-shadow:0 8px 20px rgba(2,6,23,0.06);align-self:flex-start;background:#fff;color:#111}
        .bm-msg.user{align-self:flex-end;background:linear-gradient(180deg,#dcfce7,#bbf7d0);color:#013027;box-shadow:none}
        .bm-typing{align-self:flex-start}
        .bm-typing-bubble{background:#fff;padding:8px;border-radius:12px;box-shadow:0 8px 20px rgba(2,6,23,0.06);display:inline-flex;gap:6px}
        .bm-typing-bubble .dot{width:7px;height:7px;background:#cbd5e1;border-radius:50%;animation:blink 1s infinite}
        .bm-typing-bubble .dot:nth-child(2){animation-delay:.15s}
        .bm-typing-bubble .dot:nth-child(3){animation-delay:.3s}
        .bm-input-row{margin-top:auto;display:flex;gap:8px;align-items:center}
        .bm-input{flex:1;padding:12px;border-radius:10px;border:1px solid #e6e8eb;box-shadow:inset 0 1px 0 rgba(255,255,255,0.6);outline:none}
        .bm-send{padding:10px 14px;border-radius:10px;border:0;background:linear-gradient(90deg,#111827,#0b1220);color:#fff;cursor:pointer}
        .bm-launcher{width:64px;height:64px;border-radius:999px;background:linear-gradient(180deg,#ffffff,#f3f4f6);display:grid;place-items:center;box-shadow:0 14px 36px rgba(4,6,20,0.3);border:0;cursor:pointer;transition:transform .18s ease}
        .bm-launcher:hover{transform:translateY(-6px) scale(1.02)}
        @keyframes blink{0%{opacity:.2}50%{opacity:1}100%{opacity:.2}}
      `}</style>
    </div>
  );
}

export default ChatbotWidget;
