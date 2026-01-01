import { useEffect, useState } from "react";
import { loadMessages, saveMessages } from "../utils/storage";

export const useChat = () => {
  const [messages, setMessages] = useState<any[]>(loadMessages());

  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  return { messages, setMessages };
};
