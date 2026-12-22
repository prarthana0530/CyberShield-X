import { useEffect, useRef, useState } from "react";
import Shell from "../Shell";
import "./SecurityAssistant.css";

const prompts = [
  ["Spot phishing", "How can I identify a phishing email?"],
  ["Check a URL", "Why might a URL be suspicious?"],
  ["I clicked a link", "What should I do after clicking a suspicious link?"],
  ["Secure an account", "How do I protect my account with MFA?"],
];

// Order matters: "I clicked a link" must match before the general link rule.
const rules = [
  [/clicked|opened|compromised/, "Close the page and stop entering information. Run trusted security software, change passwords from a known-clean device, enable MFA, keep screenshots, and follow your organization’s incident process."],
  [/ransomware|malware|virus/, "Do not pay or respond to unknown prompts. Disconnect the affected device from the network if safe, keep the evidence, restore from known-good backups, and report the incident."],
  [/phish|spam|email|suspicious message/, "Watch for unexpected urgency, impersonation, unusual sender addresses, requests for sensitive information, and mismatched or shortened links. Verify through a known phone number or website."],
  [/url|link|domain|website/, "Check the full domain, not just the familiar text at the start. Compare it with the organization’s known address and check the spelling. HTTPS alone does not prove a site is trustworthy."],
  [/password|account|mfa|2fa/, "Use a unique long passphrase, turn on MFA, and use a reputable password manager. If an account may be compromised, change credentials from a trusted device and review recovery settings."],
];
const fallback = "Verify the claim through an official channel first. Never share passwords or codes, inspect links before opening them, and keep any evidence.";

const reply = (text) => rules.find(([pattern]) => pattern.test(text.toLowerCase()))?.[1] ?? fallback;

export function SecurityAssistant() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const timer = useRef();
  const end = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (messages.length) end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, typing]);

  const send = (value) => {
    const text = value.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setDraft("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: reply(text) }]);
      setTyping(false);
    }, 600);
  };

  const reset = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setMessages([]);
    setDraft("");
  };

  return (
    <Shell>
      <main className="ai-app">
        <aside className="ai-side">
          <button type="button" className="ai-new" onClick={reset}>+ New chat</button>
          <h2>Topics</h2>
          {prompts.map(([label, question]) => (
            <button type="button" className="ai-topic" key={label} onClick={() => send(question)}>{label}</button>
          ))}
          <p>Do not enter passwords, account codes, or private data.</p>
        </aside>

        <section className="ai-chat">
          <header className="ai-top">
            <span className="ai-avatar">AI</span>
            <div>
              <h1>Security assistant</h1>
              <span className="ai-online">Online, rule-based guidance</span>
            </div>
            <button type="button" className="ai-new ai-new-mobile" onClick={reset}>New chat</button>
          </header>

          <div className="ai-thread" aria-live="polite">
            {!messages.length ? (
              <div className="ai-welcome">
                <span className="ai-orb" aria-hidden="true" />
                <h2>How can I help you stay safe?</h2>
                <div className="ai-cards">
                  {prompts.map(([label, question]) => (
                    <button type="button" key={label} onClick={() => send(question)}>
                      <strong>{label}</strong><span>{question}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m, i) => (
                <div className={`ai-msg ai-${m.role}`} key={i}>
                  {m.role === "bot" && <span className="ai-avatar">AI</span>}
                  <p>{m.text}</p>
                </div>
              ))
            )}
            {typing && (
              <div className="ai-msg ai-bot">
                <span className="ai-avatar">AI</span>
                <p className="ai-dots" aria-label="Assistant is typing"><i /><i /><i /></p>
              </div>
            )}
            <div ref={end} />
          </div>

          <div className="ai-composer">
            <textarea
              rows="1"
              value={draft}
              aria-label="Message the security assistant"
              placeholder="Ask about phishing, links, passwords..."
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(draft);
                }
              }}
            />
            <button type="button" onClick={() => send(draft)} disabled={!draft.trim() || typing} aria-label="Send message">↑</button>
          </div>
        </section>
      </main>
    </Shell>
  );
}

function ModulePage({ title, description, children }) {
  return (
    <Shell>
      <main className="module-page">
        <header className="module-header"><div><h1>{title}</h1><p>{description}</p></div></header>
        {children}
      </main>
    </Shell>
  );
}

export function ThreatIntelligence() {
  const rows = [
    ["Credential phishing campaign", "Phishing", "High"],
    ["Ransomware activity reported", "Malware", "Critical"],
    ["Edge-device exposure advisory", "Vulnerability", "Medium"],
  ];
  return <ModulePage title="Threat intelligence" description="Illustrative threat feed for student-project awareness."><section className="module-panel"><div className="responsive-table"><table><thead><tr><th>Threat</th><th>Category</th><th>Severity</th></tr></thead><tbody>{rows.map((row) => <tr key={row[0]}>{row.map((value) => <td key={value}>{value}</td>)}</tr>)}</tbody></table></div></section></ModulePage>;
}

export function NetworkMonitor() {
  const devices = [["CS-Workstation","192.168.1.12","Online"],["Mobile device","192.168.1.18","Online"],["Router","192.168.1.1","Online"],["Unknown IoT","192.168.1.43","Review"]];
  return <ModulePage title="Network monitor" description="Simulated authorized-local-network overview."><section className="module-grid module-grid-two"><article className="module-panel"><h2>Network status</h2><p>Healthy · 4 simulated devices</p></article><article className="module-panel"><h2>Recommendations</h2><p>Use strong router credentials and isolate guests and IoT devices.</p></article></section><section className="module-panel"><div className="responsive-table"><table><thead><tr><th>Device</th><th>Address</th><th>Status</th></tr></thead><tbody>{devices.map((row) => <tr key={row[0]}>{row.map((value) => <td key={value}>{value}</td>)}</tr>)}</tbody></table></div></section></ModulePage>;
}

export function EmailAnalyzer() {
  const [text, setText] = useState("");
  const [sender, setSender] = useState("");
  const [subject, setSubject] = useState("");
  const lower = text.toLowerCase();
  const findings = [
    [/urgent|immediately|suspended|within \d+/, "Urgency or threatened action"],
    [/password|otp|verification code|credentials/, "Requests sensitive account information"],
    [/https?:\/\//, "Contains a link that should be verified"],
    [/invoice|payment|wire|gift|prize|lottery/, "Potential payment or lure language"],
  ].filter(([pattern]) => pattern.test(lower)).map(([,label]) => label);
  const senderMismatch = /paypa1|micr0soft|gmai1|@[^.\s]+\.[^.\s]+-/.test(sender.toLowerCase());
  if (senderMismatch) findings.push("Sender address may contain suspicious spelling");
  const score = text || sender || subject
    ? Math.min(100, findings.length * 18 + (text.trim() ? 8 : 0))
    : 0;
  const risk = score >= 55 ? "High" : score >= 25 ? "Medium" : "Low";

  return (
    <ModulePage title="Email phishing analyzer" description="Review a message locally for defensive warning signals.">
      <section className="email-analyzer">
        <article className="email-compose">
          <div className="email-compose-head">
            <div><span>Message review</span><h2>Analyze email</h2></div>
            <span className="email-local">Local analysis</span>
          </div>

          <div className="email-fields">
            <label htmlFor="emailSender"><span>Sender</span><input id="emailSender" value={sender} onChange={(e) => setSender(e.target.value)} placeholder="sender@example.com" /></label>
            <label htmlFor="emailSubject"><span>Subject</span><input id="emailSubject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Email subject" /></label>
          </div>

          <label className="email-body-field" htmlFor="emailText">
            <span>Message body</span>
            <textarea id="emailText" rows="13" value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste the email subject and message body here. Avoid including passwords or private codes." />
          </label>

          <div className="email-compose-footer">
            <span>{text.length} characters</span>
            <button type="button" className="module-primary" onClick={() => document.getElementById("emailResults")?.scrollIntoView({ behavior: "smooth", block: "start" })}>Review indicators</button>
          </div>
        </article>

        <aside className="email-results" id="emailResults">
          <div className="email-score-head">
            <div><span>Risk score</span><strong className={`email-risk-${risk.toLowerCase()}`}>{risk}</strong></div>
            <div className="email-score"><strong>{score}</strong><span>/100</span></div>
          </div>

          <div className="email-score-track"><span style={{ width: `${score}%` }} /></div>

          <div className="email-findings">
            <h2>Warning indicators</h2>
            {text || sender || subject ? (
              findings.length ? findings.map((item) => (
                <div className="email-finding" key={item}><span aria-hidden="true">!</span><p>{item}</p></div>
              )) : <div className="email-clear"><strong>No strong signals found</strong><p>Verify the sender and destination independently.</p></div>
            ) : (
              <p className="email-empty">Paste a message to begin the local review.</p>
            )}
          </div>

          <div className="email-advice">
            <strong>Safe next step</strong>
            <p>Do not open unexpected links or attachments. Verify the request through a known phone number or official website.</p>
          </div>
        </aside>
      </section>
    </ModulePage>
  );
}

export function AuditLog() {
  const events=[["09:41","Account login","Successful"],["09:36","URL scan","Completed"],["09:18","Report export","Prepared"]];
  return <ModulePage title="User audit log" description="Demo account activity history."><section className="module-panel"><div className="responsive-table"><table><thead><tr><th>Time</th><th>Event</th><th>Result</th></tr></thead><tbody>{events.map((row)=><tr key={row.join("-")}>{row.map((value)=><td key={value}>{value}</td>)}</tr>)}</tbody></table></div></section></ModulePage>;
}