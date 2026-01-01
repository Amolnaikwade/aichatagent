import axios from "axios";

export const sendMessage = async (text: string, retries = 3) => {
  try {
    const res = await axios.post("http://localhost:4000/api/chat", { text });
    return res.data;
  } catch (err) {
    if (retries > 0) {
      return sendMessage(text, retries - 1);
    }
    throw err;
  }
};
