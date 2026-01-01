import { useState } from "react";

const MAX_WORDS = 50;

export default function ChatInput({ onSend }: any) {
  const [text, setText] = useState("");

  const wordCount =
    text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  const isOverLimit = wordCount > MAX_WORDS;

  return (
    <div className="space-y-2">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border p-2 w-full rounded"
        placeholder="Type your message..."
      />

      {/* Word counter */}
      <p className="text-sm text-gray-600">
        {wordCount}/{MAX_WORDS} words
      </p>

      {/* Warning */}
      {isOverLimit && (
        <p className="text-red-500 text-sm">
          ⚠️ Message too long (max {MAX_WORDS} words)
        </p>
      )}

      <button
        disabled={isOverLimit || wordCount === 0}
        onClick={() => {
          onSend(text);
          setText("");
        }}
        className={`px-4 py-2 rounded text-white ${
          isOverLimit
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        Send
      </button>
    </div>
  );
}
