export const saveMessages = (messages: any[]) => {
  localStorage.setItem("chat_messages", JSON.stringify(messages));
};

export const loadMessages = () => {
  const data = localStorage.getItem("chat_messages");
  return data ? JSON.parse(data) : [];
};
