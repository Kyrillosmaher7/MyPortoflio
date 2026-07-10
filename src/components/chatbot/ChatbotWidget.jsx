import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { sendChatMessage } from "../../services/chatbotService";
import "./Chatbot.css";

const INTRO_MESSAGE = {
  role: "assistant",
  content:
    "Hi, I'm a placeholder for Kyrillos's future personal assistant. Soon I'll be able to answer questions about his research and projects directly. For now, try me — I'll respond, just not intelligently yet!",
};

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([INTRO_MESSAGE]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function handleSend(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    const nextMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setIsSending(true);

    try {
      const { reply } = await sendChatMessage(trimmed, nextMessages);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong reaching the assistant. Please try again later.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="chatbot">
      <AnimatePresence>
        {open && (
          <motion.div
            className="chatbot__panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Chat with Kyrillos's assistant (preview feature)"
          >
            <div className="chatbot__header">
              <div className="chatbot__header-title">
                <Sparkles size={15} />
                <span>Ask Kyrillos — Preview</span>
              </div>
              <button
                className="chatbot__close"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            <p className="chatbot__notice mono-label">FUTURE FEATURE · NOT YET CONNECTED</p>

            <div className="chatbot__messages" ref={scrollRef}>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`chatbot__bubble chatbot__bubble--${msg.role}`}
                >
                  {msg.content}
                </div>
              ))}
              {isSending && (
                <div className="chatbot__bubble chatbot__bubble--assistant chatbot__bubble--typing">
                  <span /> <span /> <span />
                </div>
              )}
            </div>

            <form className="chatbot__input-row" onSubmit={handleSend}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                aria-label="Type a message"
                disabled={isSending}
              />
              <button type="submit" aria-label="Send message" disabled={isSending || !input.trim()}>
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className="chatbot__toggle"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
