"use client"

import { useState, useEffect, useRef } from "react"
import Message from "./Message"
import InputArea from "./InputArea"
import { MessageType } from "@/types"

export default function ChatWindow() {
  const [messages, setMessages] = useState<MessageType[]>([])
  const [loading, setLoading] = useState(false)

  const bottomRef = useRef<HTMLDivElement>(null)

  const sendMessage = async (text: string) => {
    const userMsg: MessageType = {
      id: Date.now().toString(),
      content: text,
      role: "user",
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMsg])
    setLoading(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: text }),
      })

      const data = await res.json()

      const botMsg: MessageType = {
        id: Date.now().toString(),
        content: data.reply,
        role: "assistant",
        timestamp: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, botMsg])
    } catch (err) {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            content: "Something went wrong 😢",
            role: "assistant",
            timestamp: new Date().toISOString(),
          }
        ])
      }

    setLoading(false)
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <div className="flex flex-col h-screen bg-gray-100">
  
  {/* Header */}
  <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 text-center text-lg font-semibold shadow">
    AI Chat Assistant 🤖
  </div>

  {/* Messages */}
  <div className="flex-1 overflow-y-auto p-4 flex justify-center">
    <div className="w-full max-w-2xl">
      
      {messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}

      {loading && (
        <div className="flex justify-start mb-3">
          <div className="bg-gray-200 px-4 py-2 rounded-xl">
            <span className="animate-bounce">.</span>
            <span className="animate-bounce delay-150">.</span>
            <span className="animate-bounce delay-300">.</span>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  </div>

  {/* Input */}
  <div className="bg-white border-t p-3">
    <div className="max-w-2xl mx-auto">
      <InputArea onSend={sendMessage} />
    </div>
  </div>

</div>
  )
}