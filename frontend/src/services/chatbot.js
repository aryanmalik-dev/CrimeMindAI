import { request } from "./api";

function sendChatMessage(message, context = {}) {
  return request("/chatbot/message", {
    method: "POST",
    body: JSON.stringify({
      message,
      context,
    }),
  });
}

function fetchChatHistory(caseId) {
  const query = caseId ? `?caseId=${encodeURIComponent(caseId)}` : "";
  return request(`/chatbot/history${query}`);
}

export { sendChatMessage, fetchChatHistory };
