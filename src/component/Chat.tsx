import { useEffect, useRef, useState } from "react";
import { sendMessage } from "../services/api";

type Message = {
  sender: "user" | "ai";
  text: string;
  time: string;
  failed?: boolean;
};

const MAX_WORDS = 50;
const MSG_KEY = "chat_messages";
const CONVO_KEY = "conversation_id";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | undefined>();
  const bottomRef = useRef<HTMLDivElement>(null);

  /* ---------------- Load chat on refresh ---------------- */
  useEffect(() => {
  if (!conversationId) return;

  fetch(`http://localhost:4000/api/chat/${conversationId}`)
    .then((res) => res.json())
    .then((history) => setMessages(history))
    .catch(console.error);
}, [conversationId]);


  /* ---------------- Save chat ---------------- */
  useEffect(() => {
    localStorage.setItem(MSG_KEY, JSON.stringify(messages));
    if (conversationId) localStorage.setItem(CONVO_KEY, conversationId);
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, conversationId]);

  /* ---------------- Word limit ---------------- */
  const wordCount = input.trim().split(/\s+/).filter(Boolean).length;
  const isLimitExceeded = wordCount > MAX_WORDS;

  /* ---------------- Send message ---------------- */
  async function handleSend() {
    if (!input.trim() || loading || isLimitExceeded) return;

    const time = new Date().toLocaleTimeString();
    const messageToSend = input;

    setMessages((prev) => [...prev, { sender: "user", text: messageToSend, time }]);
    setInput("");
    setLoading(true);

    try {
      const res = await sendMessage(messageToSend, conversationId);

      setConversationId(res.conversationId);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: res.reply, time: new Date().toLocaleTimeString() }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "⚠️ Message failed. Retry?", time, failed: true }
      ]);
    } finally {
      setLoading(false);
    }
  }

  /* ---------------- Retry failed message ---------------- */
  async function handleRetry(msgIndex: number) {
    const msg = messages[msgIndex];
    if (!msg) return;

    const newMessages = [...messages];
    newMessages.splice(msgIndex, 1); // remove failed message
    setMessages(newMessages);
    setInput(msg.text); // put back in input
  }

  /* ---------------- Clear chat ---------------- */
  function clearChat() {
    setMessages([]);
    setConversationId(undefined);
    localStorage.removeItem(MSG_KEY);
    localStorage.removeItem(CONVO_KEY);
  }

  return (
    <div className="chat-container">
      <h2>AI Support Chat</h2>

      <div className="chat-box">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.sender}`}>
            <div>{m.text}</div>
            <small className="time">{m.time}</small>
            {m.failed && (
              <button className="retry-btn" onClick={() => handleRetry(i)}>
                Retry
              </button>
            )}
          </div>
        ))}

        {loading && <div className="msg ai">Typing...</div>}
        <div ref={bottomRef} />
      </div>

      <div className="input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask something..."
        />
        <button disabled={loading || isLimitExceeded} onClick={handleSend}>
          Send
        </button>
        <button className="clear-btn" onClick={clearChat}>
          Clear Chat
        </button>
      </div>

      <p className={isLimitExceeded ? "text-red-500" : "text-gray-500"}>
        {wordCount}/{MAX_WORDS} words
      </p>
    </div>
  );
}
