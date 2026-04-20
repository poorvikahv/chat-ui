import { MessageType } from "@/types"

export default function Message({ message }: { message: MessageType }) {
  const isUser = message.role === "user"

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3 px-2 animate-fadeIn`}>
  <div
    className={`px-4 py-2 rounded-2xl shadow max-w-xs ${
      isUser
        ? "bg-blue-500 text-white rounded-br-none"
        : "bg-white text-black rounded-bl-none border"
    }`}
  >
    <p>{message.content}</p>
    <span className="text-xs opacity-70 block text-right mt-1">
      {new Date(message.timestamp).toLocaleTimeString()}
    </span>
  </div>
</div>
  )
}