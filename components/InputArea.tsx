"use client"

import { useState } from "react"

export default function InputArea({ onSend }: { onSend: (msg: string) => void }) {
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return
    onSend(input)
    setInput("")
  }

  return (
    <div className="flex p-3 border-t">
      <input
        className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        placeholder="Type a message..."
      />
      <button
        onClick={handleSend}
        disabled={!input}
        className="ml-2 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-full transition"
      >
        Send
      </button>
    </div>
  )
}