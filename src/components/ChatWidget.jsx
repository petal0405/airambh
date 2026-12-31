import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const API_URL =
  import.meta.env.VITE_CHAT_API_URL || 'https://tvl5ljbjic.execute-api.ap-south-1.amazonaws.com/chat'

const FALLBACK_NOTE = 'Direct knowledge base excerpt while live AI model access is being enabled'
const GREETING = { from: 'bot', text: 'Hi! Ask me about our course, team programmes or policies.' }

// One id per browser tab, so follow-up questions belong to the same session.
function getSessionId() {
  let id = sessionStorage.getItem('chatSessionId')
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem('chatSessionId', id)
  }
  return id
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const previousQuestion = useRef('')
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' })
  }, [messages, busy, open])

  const add = (message) => setMessages((all) => [...all, message])

  const send = async (e) => {
    e.preventDefault()
    const message = input.trim()
    if (!message || busy) return
    add({ from: 'user', text: message })
    setInput('')
    setBusy(true)
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message,
          sessionId: getSessionId(),
          previousQuestion: previousQuestion.current,
        }),
        signal: AbortSignal.timeout(30000),
      })
      if (!response.ok) throw new Error(String(response.status))
      const data = await response.json()
      previousQuestion.current = message
      add({
        from: 'bot',
        // Sources are shown as links below, so drop the trailing "Source: ..." line.
        text: data.answer.replace(/\n*Source:[^\n]*$/, ''),
        sources: data.sources || [],
        fallback: data.fallback,
      })
    } catch (error) {
      add({
        from: 'bot',
        text:
          error.message === '429'
            ? 'Too many requests just now. Please wait a few seconds and try again.'
            : 'Sorry, I could not reach the assistant. Please try again or use the Contact Us page.',
      })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="chat">
      {open && (
        <section
          className="chat-panel"
          aria-label="Chat assistant"
          onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        >
          <header className="chat-head">
            <strong>Ask Airambh</strong>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
          </header>
          <div className="chat-log" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>
                <p>{m.text}</p>
                {m.sources?.map((s) => (
                  <div className="chat-source" key={s.page}>
                    Source: <Link to={new URL(s.url).pathname}>{s.page}</Link>
                  </div>
                ))}
                {m.fallback && <div className="chat-note">{FALLBACK_NOTE}</div>}
              </div>
            ))}
            {busy && <div className="chat-msg bot"><p className="muted">Searching…</p></div>}
            <div ref={endRef} />
          </div>
          <form className="chat-form" onSubmit={send}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Type your question"
              aria-label="Your question"
            />
            <button className="btn btn-sm" type="submit" disabled={busy || !input.trim()}>Send</button>
          </form>
        </section>
      )}
      <button type="button" className="btn chat-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close chat' : '💬 Ask us'}
      </button>
    </div>
  )
}
