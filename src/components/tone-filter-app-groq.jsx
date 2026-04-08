import { useState, useRef, useEffect } from "react";

const PERSONALITIES = [
  { id: "gentle", label: "Gentle & Kind", emoji: "🌸", desc: "Warm, empathetic, soft language", color: "#e8a598" },
  { id: "professional", label: "Professional", emoji: "💼", desc: "Formal, clear, businesslike", color: "#7a9bbf" },
  { id: "direct", label: "Direct & Bold", emoji: "⚡", desc: "Blunt, confident, no fluff", color: "#c4a35a" },
  { id: "playful", label: "Playful & Casual", emoji: "✨", desc: "Friendly, light, conversational", color: "#9b87c4" },
  { id: "analytical", label: "Analytical", emoji: "🔬", desc: "Logical, precise, structured", color: "#6bab8a" },
];

const getPersonality = (id) => PERSONALITIES.find((p) => p.id === id);

const STORAGE_KEY = "tonefilter-contacts-v1";
const MY_PROFILE_KEY = "tonefilter-myprofile-v1";
const GROQ_KEY_KEY = "tonefilter-groqkey-v1";

async function loadContacts() {
  try { const r = await window.storage.get(STORAGE_KEY); return r ? JSON.parse(r.value) : []; } catch { return []; }
}
async function saveContacts(c) {
  try { await window.storage.set(STORAGE_KEY, JSON.stringify(c)); } catch {}
}
async function loadMyProfile() {
  try { const r = await window.storage.get(MY_PROFILE_KEY); return r ? JSON.parse(r.value) : { personality: "gentle" }; } catch { return { personality: "gentle" }; }
}
async function saveMyProfile(p) {
  try { await window.storage.set(MY_PROFILE_KEY, JSON.stringify(p)); } catch {}
}
async function loadGroqKey() {
  try { const r = await window.storage.get(GROQ_KEY_KEY); return r ? r.value : ""; } catch { return ""; }
}
async function saveGroqKey(k) {
  try { await window.storage.set(GROQ_KEY_KEY, k); } catch {}
}

// ── API key setup screen ──────────────────────────────────────────
function SetupScreen({ onSave }) {
  const [key, setKey] = useState("");
  const [showKey, setShowKey] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#0f0e0c", color: "#e8e2d9", fontFamily: "'Georgia', serif", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ maxWidth: 480, width: "100%" }}>
        <div style={{ fontSize: "0.65rem", letterSpacing: "0.25em", color: "#8a7d6a", textTransform: "uppercase", marginBottom: "0.5rem" }}>Communication Intelligence</div>
        <h1 style={{ margin: "0 0 0.5rem", fontSize: "2rem", fontWeight: 400, letterSpacing: "-0.02em" }}>
          Tone<span style={{ color: "#e8a598", fontStyle: "italic" }}>Filter</span>
        </h1>
        <p style={{ color: "#6a5f50", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "2rem" }}>
          To get started you need a free Groq API key. Groq is completely free — no credit card required.
        </p>

        <div style={{ background: "#141210", border: "1px solid #2a2520", borderRadius: "0.75rem", padding: "1.75rem" }}>
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#6a5f50", marginBottom: "1.25rem" }}>Get your free Groq API key</div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
            {[
              { step: "1", text: "Go to", link: "console.groq.com", url: "https://console.groq.com" },
              { step: "2", text: "Sign up with your email (no credit card)" },
              { step: "3", text: 'Click "API Keys" in the left sidebar' },
              { step: "4", text: 'Click "Create API Key", give it any name' },
              { step: "5", text: "Copy the key and paste it below" },
            ].map((s) => (
              <div key={s.step} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#1e1a14", border: "1px solid #3a3020", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem", color: "#8a7d6a", flexShrink: 0, marginTop: "0.1rem" }}>{s.step}</div>
                <div style={{ fontSize: "0.85rem", color: "#ccc5b5", lineHeight: 1.5 }}>
                  {s.text}{" "}
                  {s.link && <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: "#e8a598", textDecoration: "none" }}>{s.link} ↗</a>}
                </div>
              </div>
            ))}
          </div>

          <div style={{ position: "relative", marginBottom: "1rem" }}>
            <input
              type={showKey ? "text" : "password"}
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="gsk_..."
              style={{ width: "100%", background: "#1a1610", border: "1px solid #2a2520", borderRadius: "0.4rem", color: "#e8e2d9", fontFamily: "monospace", fontSize: "0.85rem", padding: "0.75rem 3rem 0.75rem 0.9rem", outline: "none", boxSizing: "border-box" }}
              onFocus={(e) => e.target.style.borderColor = "#3a3020"}
              onBlur={(e) => e.target.style.borderColor = "#2a2520"}
            />
            <button onClick={() => setShowKey(!showKey)} style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", color: "#6a5f50", cursor: "pointer", fontSize: "0.75rem", fontFamily: "inherit" }}>
              {showKey ? "hide" : "show"}
            </button>
          </div>

          <button
            onClick={() => { if (key.trim()) { saveGroqKey(key.trim()); onSave(key.trim()); } }}
            disabled={!key.trim()}
            style={{ width: "100%", background: key.trim() ? "#e8a598" : "#1a1610", color: key.trim() ? "#0f0e0c" : "#4a3f30", border: "none", borderRadius: "0.4rem", padding: "0.85rem", fontFamily: "inherit", fontSize: "0.9rem", fontWeight: 600, cursor: key.trim() ? "pointer" : "default", transition: "all 0.2s" }}
          >
            ✦ Save & Start Using ToneFilter
          </button>

          <div style={{ marginTop: "1rem", fontSize: "0.7rem", color: "#4a3f30", lineHeight: 1.6 }}>
            Your key is stored locally in your browser only. It is never sent anywhere except directly to Groq's API.
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main app ──────────────────────────────────────────────────────
export default function App() {
  const [groqKey, setGroqKey] = useState(null); // null = loading, "" = not set
  const [myPersonality, setMyPersonality] = useState("gentle");
  const [theirPersonality, setTheirPersonality] = useState("direct");
  const [mode, setMode] = useState("receive");
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("filter");
  const [history, setHistory] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showAddContact, setShowAddContact] = useState(false);
  const [newContact, setNewContact] = useState({ name: "", personality: "direct", note: "" });
  const outputRef = useRef(null);

  useEffect(() => {
    (async () => {
      const [savedContacts, savedProfile, savedKey] = await Promise.all([loadContacts(), loadMyProfile(), loadGroqKey()]);
      setContacts(savedContacts);
      setMyPersonality(savedProfile.personality);
      setGroqKey(savedKey); // "" if not set yet
    })();
  }, []);

  const handleSetMyPersonality = async (p) => { setMyPersonality(p); await saveMyProfile({ personality: p }); };
  const handleSelectContact = (c) => { setSelectedContact(c.id); setTheirPersonality(c.personality); };
  const handleAddContact = async () => {
    if (!newContact.name.trim()) return;
    const c = { ...newContact, id: Date.now().toString(), name: newContact.name.trim() };
    const updated = [...contacts, c];
    setContacts(updated); await saveContacts(updated);
    setNewContact({ name: "", personality: "direct", note: "" });
    setShowAddContact(false); handleSelectContact(c);
  };
  const handleDeleteContact = async (id, e) => {
    e.stopPropagation();
    const updated = contacts.filter((c) => c.id !== id);
    setContacts(updated); await saveContacts(updated);
    if (selectedContact === id) setSelectedContact(null);
  };

  const filterMessage = async () => {
    if (!inputText.trim() || !groqKey) return;
    setLoading(true); setOutputText("");

    const me = getPersonality(myPersonality);
    const them = getPersonality(theirPersonality);
    const contact = contacts.find((c) => c.id === selectedContact);
    const theirContext = contact?.note
      ? `${them.label} style (${them.desc}). Additional context: ${contact.note}`
      : `${them.label} style (${them.desc})`;

    const systemPrompt = `You are a communication tone translator. Rewrite messages preserving ALL original meaning, facts, context, and intent. Never add or remove information. Only change HOW it is said, never WHAT is said.`;

    const userPrompt = mode === "receive"
      ? `The message was written by ${contact ? contact.name : "someone"} who communicates in a ${theirContext}.
I am a ${me.label} person (${me.desc}) and find their tone uncomfortable.
Rewrite this message in a tone comfortable for me (${me.label}) while keeping all content intact.

Original message:
${inputText}

Rewritten message (same content, adapted tone only):`
      : `I naturally communicate in a ${me.label} style (${me.desc}).
The person I'm sending this to is ${contact ? contact.name + ", who" : "someone who"} prefers a ${theirContext}.
Rewrite my message to suit their preference while keeping all content intact.

My original message:
${inputText}

Rewritten message (same content, adapted to their preferred tone):`;

    try {
      // Groq uses the OpenAI-compatible API format
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile", // Groq's best free model
          max_tokens: 1024,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errMsg = data?.error?.message || JSON.stringify(data);
        if (response.status === 401) {
          setOutputText("Invalid API key. Please check your Groq key in Settings.");
        } else {
          setOutputText(`API Error: ${errMsg}`);
        }
        setLoading(false); return;
      }

      const result = data.choices?.[0]?.message?.content || "No output returned. Please try again.";
      setOutputText(result);
      setHistory((h) => [
        { mode, input: inputText, output: result, myP: myPersonality, theirP: theirPersonality, contactName: contact?.name, ts: Date.now() },
        ...h.slice(0, 9),
      ]);
    } catch (e) {
      setOutputText(`Connection error: ${e.message}`);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (outputText && outputRef.current) outputRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [outputText]);

  // Still loading from storage
  if (groqKey === null) return (
    <div style={{ minHeight: "100vh", background: "#0f0e0c", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "#4a3f30", fontFamily: "Georgia, serif", fontSize: "0.85rem" }}>Loading…</div>
    </div>
  );

  // No key set yet — show setup screen
  if (groqKey === "") return <SetupScreen onSave={(k) => setGroqKey(k)} />;

  const myP = getPersonality(myPersonality);
  const theirP = getPersonality(theirPersonality);
  const activeContact = contacts.find((c) => c.id === selectedContact);
  const inputStyle = { width: "100%", background: "#1a1610", border: "1px solid #2a2520", borderRadius: "0.4rem", color: "#e8e2d9", fontFamily: "inherit", fontSize: "0.85rem", padding: "0.6rem 0.8rem", outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", minHeight: "100vh", background: "#0f0e0c", color: "#e8e2d9" }}>
      <div style={{ position: "fixed", inset: 0, backgroundImage: "radial-gradient(ellipse at 20% 20%, #1a1208 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, #0a1015 0%, transparent 60%)", pointerEvents: "none" }} />

      <header style={{ position: "relative", padding: "2rem 2rem 1.25rem", borderBottom: "1px solid #2a2520", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.25em", color: "#8a7d6a", textTransform: "uppercase", marginBottom: "0.4rem" }}>Communication Intelligence</div>
          <h1 style={{ margin: 0, fontSize: "clamp(1.4rem, 4vw, 2.2rem)", fontWeight: 400, letterSpacing: "-0.02em" }}>
            Tone<span style={{ color: myP.color, fontStyle: "italic" }}>Filter</span>
          </h1>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          {["filter", "contacts", "history"].map((t) => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ background: activeTab === t ? "#1e1a14" : "transparent", border: `1px solid ${activeTab === t ? "#3a3020" : "transparent"}`, color: activeTab === t ? "#e8e2d9" : "#6a5f50", padding: "0.4rem 0.9rem", borderRadius: "2rem", cursor: "pointer", fontSize: "0.75rem", letterSpacing: "0.05em", fontFamily: "inherit", transition: "all 0.2s", textTransform: "capitalize" }}>
              {t}
            </button>
          ))}
          <button onClick={async () => { await saveGroqKey(""); setGroqKey(""); }} style={{ background: "transparent", border: "1px solid #2a2520", color: "#4a3f30", padding: "0.4rem 0.9rem", borderRadius: "2rem", cursor: "pointer", fontSize: "0.7rem", fontFamily: "inherit" }} title="Change API key">
            ⚙ Key
          </button>
        </div>
      </header>

      <main style={{ maxWidth: 920, margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* ── FILTER TAB ── */}
        {activeTab === "filter" && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <section style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "1.5rem", alignItems: "start", marginBottom: "1.75rem" }}>
              <div>
                <div style={{ fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6a5f50", marginBottom: "0.6rem" }}>My Personality</div>
                <PersonalityPicker value={myPersonality} onChange={handleSetMyPersonality} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", paddingTop: "1.8rem" }}>
                <div style={{ width: 1, height: "1.5rem", background: "#2a2520" }} />
                <div style={{ width: 30, height: 30, borderRadius: "50%", border: "1px solid #3a3020", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", color: "#6a5f50" }}>⇄</div>
                <div style={{ width: 1, height: "1.5rem", background: "#2a2520" }} />
              </div>
              <div>
                <div style={{ fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6a5f50", marginBottom: "0.6rem" }}>
                  Their Personality {activeContact && <span style={{ color: theirP.color }}>· {activeContact.name}</span>}
                </div>
                {contacts.length > 0 && (
                  <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.6rem" }}>
                    {contacts.map((c) => {
                      const cp = getPersonality(c.personality);
                      return (
                        <button key={c.id} onClick={() => handleSelectContact(c)} style={{ background: selectedContact === c.id ? `${cp.color}20` : "#1a1610", border: `1px solid ${selectedContact === c.id ? cp.color + "60" : "#2a2520"}`, borderRadius: "2rem", padding: "0.25rem 0.7rem", cursor: "pointer", fontFamily: "inherit", fontSize: "0.72rem", color: selectedContact === c.id ? cp.color : "#8a7d6a", transition: "all 0.2s" }}>
                          {cp.emoji} {c.name}
                        </button>
                      );
                    })}
                    <button onClick={() => setSelectedContact(null)} style={{ background: "transparent", border: "1px solid #2a2520", borderRadius: "2rem", padding: "0.25rem 0.7rem", cursor: "pointer", fontFamily: "inherit", fontSize: "0.72rem", color: "#4a3f30" }}>
                      Custom
                    </button>
                  </div>
                )}
                <PersonalityPicker value={theirPersonality} onChange={(p) => { setTheirPersonality(p); setSelectedContact(null); }} />
              </div>
            </section>

            <div style={{ display: "flex", background: "#1a1610", border: "1px solid #2a2520", borderRadius: "0.5rem", marginBottom: "1.25rem", overflow: "hidden" }}>
              {[
                { id: "receive", icon: "📥", text: "Filter Incoming", sub: "Adapt their message to my comfort" },
                { id: "send", icon: "📤", text: "Adapt Outgoing", sub: "Rewrite my message for their preference" },
              ].map((m) => (
                <button key={m.id} onClick={() => setMode(m.id)} style={{ flex: 1, background: mode === m.id ? "#231f18" : "transparent", border: "none", borderRight: m.id === "receive" ? "1px solid #2a2520" : "none", color: mode === m.id ? "#e8e2d9" : "#6a5f50", padding: "0.85rem 1.25rem", cursor: "pointer", fontFamily: "inherit", textAlign: "left", transition: "all 0.2s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span>{m.icon}</span>
                    <div>
                      <div style={{ fontSize: "0.82rem", fontWeight: 600 }}>{m.text}</div>
                      <div style={{ fontSize: "0.68rem", color: mode === m.id ? "#8a7d6a" : "#4a3f30", marginTop: "0.1rem" }}>{m.sub}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div style={{ fontSize: "0.68rem", color: "#6a5f50", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.6rem" }}>
              {mode === "receive"
                ? `From ${activeContact ? activeContact.name : `a ${theirP.label} person`} → filtered for your ${myP.label} comfort`
                : `Your ${myP.label} message → adapted for ${activeContact ? activeContact.name : `a ${theirP.label} reader`}`}
            </div>

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={mode === "receive" ? "Paste the message you received..." : "Write your message here..."}
              style={{ width: "100%", minHeight: 140, background: "#1a1610", border: "1px solid #2a2520", borderRadius: "0.5rem", color: "#e8e2d9", fontFamily: "inherit", fontSize: "0.9rem", padding: "1rem", resize: "vertical", outline: "none", lineHeight: 1.7, boxSizing: "border-box" }}
              onFocus={(e) => e.target.style.borderColor = "#3a3020"}
              onBlur={(e) => e.target.style.borderColor = "#2a2520"}
            />

            <button onClick={filterMessage} disabled={loading || !inputText.trim()} style={{ marginTop: "0.75rem", width: "100%", background: loading || !inputText.trim() ? "#1a1610" : myP.color, color: loading || !inputText.trim() ? "#4a3f30" : "#0f0e0c", border: "none", borderRadius: "0.5rem", padding: "0.9rem", fontFamily: "inherit", fontSize: "0.9rem", fontWeight: 600, cursor: loading || !inputText.trim() ? "default" : "pointer", transition: "all 0.3s", letterSpacing: "0.04em" }}>
              {loading ? "Translating tone…" : mode === "receive" ? "✦ Filter for my comfort" : "✦ Adapt for their preference"}
            </button>

            {(outputText || loading) && (
              <div ref={outputRef} style={{ marginTop: "1.5rem", background: "#141210", border: `1px solid ${myP.color}30`, borderRadius: "0.5rem", padding: "1.5rem", animation: "fadeIn 0.4s ease" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: myP.color }}>
                    {mode === "receive" ? `Adapted for ${myP.label}` : `Adapted for ${activeContact ? activeContact.name : theirP.label}`}
                  </div>
                  {outputText && (
                    <button onClick={() => navigator.clipboard?.writeText(outputText)} style={{ background: "transparent", border: "1px solid #2a2520", color: "#6a5f50", padding: "0.25rem 0.75rem", borderRadius: "1rem", cursor: "pointer", fontSize: "0.7rem", fontFamily: "inherit" }}>
                      Copy
                    </button>
                  )}
                </div>
                {loading
                  ? <div style={{ color: "#4a3f30", fontSize: "0.85rem", fontStyle: "italic" }}>Rewriting tone while preserving your message…</div>
                  : <div style={{ color: "#ccc5b5", lineHeight: 1.8, fontSize: "0.9rem", whiteSpace: "pre-wrap" }}>{outputText}</div>
                }
              </div>
            )}
          </div>
        )}

        {/* ── CONTACTS TAB ── */}
        {activeTab === "contacts" && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6a5f50" }}>Saved Contacts</div>
              <button onClick={() => setShowAddContact(!showAddContact)} style={{ background: showAddContact ? "#1e1a14" : "transparent", border: "1px solid #3a3020", color: "#8a7d6a", padding: "0.4rem 1rem", borderRadius: "2rem", cursor: "pointer", fontSize: "0.75rem", fontFamily: "inherit" }}>
                {showAddContact ? "Cancel" : "+ Add Contact"}
              </button>
            </div>

            {showAddContact && (
              <div style={{ background: "#141210", border: "1px solid #2a2520", borderRadius: "0.5rem", padding: "1.25rem", marginBottom: "1.25rem", animation: "fadeIn 0.2s ease" }}>
                <div style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#6a5f50", marginBottom: "1rem" }}>New Contact</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <div>
                    <div style={{ fontSize: "0.7rem", color: "#6a5f50", marginBottom: "0.3rem" }}>Name *</div>
                    <input value={newContact.name} onChange={(e) => setNewContact({ ...newContact, name: e.target.value })} placeholder="e.g. My Boss, Client X..." style={inputStyle} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.7rem", color: "#6a5f50", marginBottom: "0.5rem" }}>Their Communication Style</div>
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                      {PERSONALITIES.map((p) => (
                        <button key={p.id} onClick={() => setNewContact({ ...newContact, personality: p.id })} style={{ background: newContact.personality === p.id ? `${p.color}20` : "#1a1610", border: `1px solid ${newContact.personality === p.id ? p.color + "60" : "#2a2520"}`, borderRadius: "2rem", padding: "0.3rem 0.8rem", cursor: "pointer", fontFamily: "inherit", fontSize: "0.75rem", color: newContact.personality === p.id ? p.color : "#8a7d6a", transition: "all 0.2s" }}>
                          {p.emoji} {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.7rem", color: "#6a5f50", marginBottom: "0.3rem" }}>Note (optional)</div>
                    <input value={newContact.note} onChange={(e) => setNewContact({ ...newContact, note: e.target.value })} placeholder="e.g. very formal in writing, tends to be blunt over email..." style={inputStyle} />
                  </div>
                  <button onClick={handleAddContact} disabled={!newContact.name.trim()} style={{ background: newContact.name.trim() ? "#c4a35a" : "#1a1610", color: newContact.name.trim() ? "#0f0e0c" : "#4a3f30", border: "none", borderRadius: "0.4rem", padding: "0.7rem", fontFamily: "inherit", fontSize: "0.85rem", fontWeight: 600, cursor: newContact.name.trim() ? "pointer" : "default", transition: "all 0.2s" }}>
                    Save Contact
                  </button>
                </div>
              </div>
            )}

            {contacts.length === 0 && !showAddContact ? (
              <div style={{ textAlign: "center", color: "#4a3f30", padding: "3rem", fontSize: "0.9rem" }}>No contacts yet. Add one to quickly select their personality when filtering.</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {contacts.map((c) => {
                  const cp = getPersonality(c.personality);
                  return (
                    <div key={c.id} style={{ background: "#141210", border: "1px solid #2a2520", borderRadius: "0.5rem", padding: "1rem 1.25rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", background: `${cp.color}20`, border: `1px solid ${cp.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", flexShrink: 0 }}>{cp.emoji}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: "0.9rem", color: "#e8e2d9", fontWeight: 500 }}>{c.name}</div>
                        <div style={{ fontSize: "0.72rem", color: cp.color, marginTop: "0.1rem" }}>{cp.label}</div>
                        {c.note && <div style={{ fontSize: "0.7rem", color: "#4a3f30", marginTop: "0.2rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.note}</div>}
                      </div>
                      <div style={{ display: "flex", gap: "0.5rem", flexShrink: 0 }}>
                        <button onClick={() => { handleSelectContact(c); setActiveTab("filter"); }} style={{ background: `${cp.color}15`, border: `1px solid ${cp.color}40`, color: cp.color, padding: "0.3rem 0.8rem", borderRadius: "2rem", cursor: "pointer", fontSize: "0.72rem", fontFamily: "inherit" }}>Use</button>
                        <button onClick={(e) => handleDeleteContact(c.id, e)} style={{ background: "transparent", border: "1px solid #2a2520", color: "#4a3f30", padding: "0.3rem 0.6rem", borderRadius: "2rem", cursor: "pointer", fontSize: "0.72rem", fontFamily: "inherit" }}>✕</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── HISTORY TAB ── */}
        {activeTab === "history" && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6a5f50", marginBottom: "1.5rem" }}>Recent Translations</div>
            {history.length === 0 ? (
              <div style={{ textAlign: "center", color: "#4a3f30", padding: "3rem", fontSize: "0.9rem" }}>No translations yet.</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {history.map((h) => {
                  const mp = getPersonality(h.myP);
                  const tp = getPersonality(h.theirP);
                  return (
                    <div key={h.ts} style={{ background: "#141210", border: "1px solid #2a2520", borderRadius: "0.5rem", padding: "1.25rem" }}>
                      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.75rem", fontSize: "0.7rem", color: "#6a5f50" }}>
                        <span style={{ color: mp.color }}>{mp.emoji} {mp.label}</span>
                        <span>⇄</span>
                        <span style={{ color: tp.color }}>{tp.emoji} {h.contactName || tp.label}</span>
                        <span style={{ marginLeft: "auto" }}>{h.mode === "receive" ? "📥 Incoming" : "📤 Outgoing"}</span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                        <div>
                          <div style={{ fontSize: "0.6rem", letterSpacing: "0.15em", color: "#4a3f30", marginBottom: "0.4rem", textTransform: "uppercase" }}>Original</div>
                          <div style={{ fontSize: "0.8rem", color: "#8a7d6a", lineHeight: 1.6, maxHeight: 80, overflow: "hidden", WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent)" }}>{h.input}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: "0.6rem", letterSpacing: "0.15em", color: mp.color + "80", marginBottom: "0.4rem", textTransform: "uppercase" }}>Translated</div>
                          <div style={{ fontSize: "0.8rem", color: "#ccc5b5", lineHeight: 1.6, maxHeight: 80, overflow: "hidden", WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent)" }}>{h.output}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        input::placeholder { color: #3a3020; }
        textarea::placeholder { color: #3a3020; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0f0e0c; } ::-webkit-scrollbar-thumb { background: #2a2520; border-radius: 3px; }
      `}</style>
    </div>
  );
}

function PersonalityPicker({ value, onChange }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      {PERSONALITIES.map((p) => (
        <button key={p.id} onClick={() => onChange(p.id)} style={{ background: value === p.id ? `${p.color}15` : "transparent", border: `1px solid ${value === p.id ? p.color + "60" : "#2a2520"}`, borderRadius: "0.4rem", padding: "0.55rem 0.8rem", cursor: "pointer", fontFamily: "inherit", textAlign: "left", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <span style={{ fontSize: "0.95rem" }}>{p.emoji}</span>
          <div>
            <div style={{ fontSize: "0.78rem", color: value === p.id ? p.color : "#8a7d6a", fontWeight: value === p.id ? 600 : 400 }}>{p.label}</div>
            <div style={{ fontSize: "0.62rem", color: "#4a3f30", marginTop: "0.1rem" }}>{p.desc}</div>
          </div>
        </button>
      ))}
    </div>
  );
}
