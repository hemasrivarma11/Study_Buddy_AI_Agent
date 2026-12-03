"use client";

import { useRef, useState } from "react";
import { useEveAgent } from "eve/react";

const suggestions = [
  "Explain photosynthesis from the beginning",
  "Teach me fractions with a simple example",
  "Quiz me on a topic I choose",
];

export function StudyChat() {
  const agent = useEveAgent();
  const [draft, setDraft] = useState("");
  const inputRef = useRef(null);
  const waiting = agent.status === "resuming";
  const busy = agent.status === "busy";

  async function send(text) {
    const message = text.trim();
    if (!message || waiting) return;
    setDraft("");
    await agent.send(message);
    inputRef.current?.focus();
  }

  function onSubmit(event) {
    event.preventDefault();
    void send(draft);
  }

  const hasMessages = agent.messages.length > 0;

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="Study Buddy home">
          <span className="brand-mark">✳</span>
          <span>study buddy</span>
        </a>
        <button className="new-chat" type="button" onClick={() => void agent.newSession()}>
          <span aria-hidden="true">＋</span> New study chat
        </button>
        <div className="sidebar-note">
          <span className="note-icon">✦</span>
          <p><strong>Small steps add up.</strong><br />Ask anything. We’ll work through it together.</p>
        </div>
        <div className="sidebar-bottom"><span className="online-dot" /> Your patient study partner</div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div><span className="mobile-brand">✳ </span><span className="top-label">YOUR STUDY SPACE</span><span className="top-divider">/</span><span>Learning chat</span></div>
          <span className="status-pill"><span className="online-dot" /> Ready to learn</span>
        </header>

        <div className={`conversation ${hasMessages ? "has-messages" : ""}`}>
          {!hasMessages ? (
            <div className="welcome">
              <div className="welcome-icon">✳</div>
              <p className="eyebrow">A LITTLE HELP GOES A LONG WAY</p>
              <h1>What would you like<br />to understand <em>today?</em></h1>
              <p className="welcome-copy">Tell me what you’re learning. I’ll start with the basics, explain each step in plain English, and help you practise.</p>
              <div className="suggestions-label">HERE ARE A FEW WAYS TO START</div>
              <div className="suggestions">
                {suggestions.map((suggestion, index) => <button key={suggestion} type="button" onClick={() => void send(suggestion)}><span>{["↗", "◒", "✧"][index]}</span>{suggestion}<b>→</b></button>)}
              </div>
            </div>
          ) : (
            <div className="message-list" aria-live="polite">
              {agent.messages.map((message) => (
                <article className={`message ${message.role === "user" ? "message-user" : "message-assistant"}`} key={message.id}>
                  <div className="avatar">{message.role === "user" ? "Y" : "✳"}</div>
                  <div className="message-content">
                    <div className="message-name">{message.role === "user" ? "You" : "Study Buddy"}</div>
                    {message.parts.map((part, index) => part.type === "text" ? <p key={part.id ?? index}>{part.text}</p> : null)}
                  </div>
                </article>
              ))}
              {busy && <div className="thinking"><span /><span /><span /> Study Buddy is thinking</div>}
              {agent.error && <div className="error-box" role="alert">I couldn’t get a reply just now. Please try again. <span>{agent.error.message}</span></div>}
            </div>
          )}
        </div>

        <div className="composer-wrap">
          <form className="composer" onSubmit={onSubmit}>
            <textarea ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void send(draft); } }} placeholder="Ask a question or tell me what you’re studying..." rows={2} disabled={waiting} aria-label="Your study question" />
            <div className="composer-footer"><span>ENTER to send <span className="key-hint">·</span> SHIFT + ENTER for a new line</span><button className="send-button" type="submit" disabled={!draft.trim() || waiting} aria-label="Send message">↑</button></div>
          </form>
          <p className="privacy-note">Learning takes time. Your Study Buddy is here whenever you’re ready.</p>
        </div>
      </section>
    </main>
  );
}
