import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const API_URL =
  import.meta.env.VITE_CHAT_API_URL || 'https://tvl5ljbjic.execute-api.ap-south-1.amazonaws.com/chat'

const FALLBACK_NOTE = 'Direct knowledge base excerpt while live AI model access is being enabled'
const GREETING = { from: 'bot', text: 'Hi! Ask me about our course, team programmes or policies.' }

// Turnstile site key: public by design. The secret key stays in AWS.
const SITE_KEY = '0x4AAAAAAHLOETLlzhg4lmfZ'
const SESSION_URL = API_URL.replace(/\/chat$/, '/session')
const STORE = 'chatSession'

let scriptLoad
function loadTurnstile() {
  scriptLoad ||= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.onload = () => resolve(window.turnstile)
    script.onerror = () => {
      scriptLoad = undefined
      script.remove()
      reject(new Error('verify'))
    }
    document.head.appendChild(script)
  })
  return scriptLoad
}

// Runs one challenge. It stays invisible unless Cloudflare wants the visitor to click.
async function solveChallenge(container) {
  const turnstile = await loadTurnstile()
  let id
  let timer
  try {
    return await new Promise((resolve, reject) => {
      timer = setTimeout(() => reject(new Error('verify')), 25000)
      id = turnstile.render(container, {
        sitekey: SITE_KEY,
        appearance: 'interaction-only',
        callback: resolve,
        'error-callback': () => reject(new Error('verify')),
      })
    })
  } finally {
    clearTimeout(timer)
    if (id !== undefined) turnstile.remove(id)
  }
}

// A signed 30-minute token, kept per tab. Renewing with the old one keeps the same conversation.
async function getToken(container) {
  const saved = JSON.parse(sessionStorage.getItem(STORE) || 'null')
  if (saved && saved.expiresAt - 60 > Date.now() / 1000) return saved.token
  const turnstileToken = await solveChallenge(container)
  const response = await fetch(SESSION_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ turnstileToken, sessionToken: saved?.token }),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error('verify')
  const session = await response.json()
  sessionStorage.setItem(STORE, JSON.stringify(session))
  return session.token
}

async function ask(body, container) {
  for (let attempt = 0; ; attempt++) {
    const token = await getToken(container)
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(30000),
    })
    if (response.status === 401 && attempt === 0) {
      sessionStorage.removeItem(STORE)
      continue
    }
    if (!response.ok) throw new Error(String(response.status))
    return response.json()
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const previousQuestion = useRef('')
  const endRef = useRef(null)
  const inputRef = useRef(null)
  const challengeRef = useRef(null)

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
      const data = await ask(
        { message, previousQuestion: previousQuestion.current },
        challengeRef.current,
      )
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
            : error.message === 'verify'
            ? 'Sorry, I could not verify your browser. Please reload the page and try again.'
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
      <div ref={challengeRef} />
      <button type="button" className="btn chat-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close chat' : '💬 Ask us'}
      </button>
    </div>
  )
}
