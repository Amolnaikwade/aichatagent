import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api"
});

export async function sendMessage(
  text: string,
  conversationId?: string
) {
  const res = await api.post("/chat", {
    text,
    conversationId
  });

  return res.data;
}
