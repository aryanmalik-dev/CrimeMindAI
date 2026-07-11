import { request } from "./api";

async function sendChatMessage(message) {
  return request("/chatbot/message", {
    method: "POST",
    body: message,
  });
}

export { sendChatMessage };