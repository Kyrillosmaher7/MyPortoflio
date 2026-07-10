/**
 * chatbotService.js
 *
 * PLACEHOLDER for a future personal chatbot feature.
 * The UI (see components/chatbot/ChatbotWidget.jsx) is fully
 * built and wired to this function — only this file needs to
 * change when a real backend/LLM endpoint exists.
 *
 * Expected future contract:
 *   POST /api/chat  { message: string, history: Array<{role, content}> }
 *   -> { reply: string }
 */

import { apiClient, DATA_SOURCE } from "./apiClient";

const CANNED_REPLIES = [
  "Thanks for the message! This assistant is a placeholder — Kyrillos hasn't wired up the real chatbot yet, but it's coming soon.",
  "I'm just a stand-in for now. Once the live assistant is connected, I'll be able to answer questions about Kyrillos's research and projects directly.",
  "This feature is under construction. In the meantime, feel free to reach out via the contact section!",
];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Send a message to the (future) chatbot backend.
 * @param {string} message
 * @param {Array<{role: 'user'|'assistant', content: string}>} history
 * @returns {Promise<{reply: string}>}
 */
export async function sendChatMessage(message, history = []) {
  if (DATA_SOURCE === "api") {
    return apiClient.post("/chat", { message, history });
  }

  // Placeholder behavior: rotate a canned response so the UI
  // feels alive during demos, without implying real intelligence.
  await delay(600);
  const reply = CANNED_REPLIES[Math.floor(Math.random() * CANNED_REPLIES.length)];
  return { reply };
}
