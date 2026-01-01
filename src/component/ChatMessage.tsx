export default function ChatMessage({ msg }: any) {
  return (
    <div className="mb-2">
      <p>{msg.text}</p>
      <small className="text-gray-500">
        {new Date(msg.timestamp).toLocaleTimeString()}
      </small>
    </div>
  );
}
