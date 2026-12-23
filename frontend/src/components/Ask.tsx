import { useAsk } from "../lib/ask.ts"

export function Ask() {
  const ask = useAsk()

  if (ask.open) {
    return (
      <section className="chat" aria-label="Ask insighter">
        <header className="split">
          <p><span className="accent">✦</span> insighter <span className="muted">· {ask.context}</span></p>
          <button className="icon-button hover-soft" aria-label="Minimize chat" onClick={ask.minimize}>⌄</button>
        </header>
        <ol className="chat-log">
          {ask.messages.length === 0 && <li>Ask about a stock once analysis is ready.</li>}
          {ask.messages.map(message => (
            <li key={message.id} className={message.from}>{message.text}</li>
          ))}
        </ol>
        <form className="chat-input" onSubmit={ask.submit}>
          <input aria-label="Ask insighter" value={ask.text} placeholder={ask.placeholder} onChange={ask.onText} />
          <button className="send" aria-label="Send">↑</button>
        </form>
      </section>
    )
  }

  if (ask.hidden) {
    return <button className="ask-fab hover-accent" aria-label="Show Ask insighter" onClick={ask.showBar}>✦</button>
  }

  return (
    <form className="ask-pill" onSubmit={ask.submit}>
      <span className="accent" aria-hidden="true">✦</span>
      <input aria-label="Ask insighter" value={ask.text} placeholder={ask.placeholder} onChange={ask.onText} />
      {ask.hasMessages && <button type="button" className="ghost" onClick={ask.maximize}>Chat</button>}
      <button className="send hover-accent" aria-label="Send">↑</button>
      <button type="button" className="icon-button hover-soft-ink" aria-label="Hide ask bar" onClick={ask.hideBar}>×</button>
    </form>
  )
}
