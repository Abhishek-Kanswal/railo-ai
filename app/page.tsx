"use client"

import { useState } from "react"
import { MessageList } from "@/components/chat/message-list"
import { ChatInput } from "@/components/chat/chat-input"
import ShinyText from "@/components/ui/ShinyText"

export default function ClientChatPage() {
  const [messages, setMessages] = useState<any[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const send = async () => {
    if (!input.trim()) return
    const userMessage = { role: "user", content: input }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      })

      const data = await res.json()
      const assistantMessage = { role: "assistant", content: data.response }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (err) {
      console.error("Chat API error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className="flex items-center justify-center h-screen w-full bg-cover bg-center bg-no-repeat"

    >
      <div
        className="flex flex-col bg-background text-foreground w-[98%] h-[98%] rounded-2xl shadow-lg p-2 m-auto"
        style={{
          backgroundImage: "url('/bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >



        {/* Header */}
        <header className="flex-shrink-0 bg-background border-b border-border px-4 py-2 flex items-center gap-3 sticky top-0 z-10">
          <h1 className="text-lg font-semibold">Chat</h1>
        </header>

        {/* Message Area */}
        <main className="flex-1 min-h-0 overflow-hidden">
          {messages.length > 0 ? (
            <div className="flex-1 overflow-y-auto overflow-x-hidden hide-scrollbar">
              <div className="max-w-4xl mx-auto px-6 py-4">
                <MessageList messages={messages} isLoading={isLoading} />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-5 text-center mt-24 md:mt-36 w-full">
              <div className="text-5xl font-bold text-muted-foreground max-w-xl leading-tight">
                What can I help you build today,{" "}
                <ShinyText
                  text="Genius"
                  disabled={false}
                  speed={3}
                  className=""
                />
                ?
              </div>

              <div className="w-full max-w-4xl">
                <ChatInput
                  value={input}
                  onChange={setInput}
                  onSend={send}
                  disabled={isLoading}
                  isLoading={isLoading}
                  messages={[]}
                />
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        {messages.length > 0 && (
          <footer className="flex-shrink-0 bg-background border-t border-border px-4 py-3 sticky bottom-0">
            <div className="max-w-4xl mx-auto">
              <ChatInput
                value={input}
                onChange={setInput}
                onSend={send}
                disabled={isLoading}
                isLoading={isLoading}
                messages={messages}
              />
            </div>
          </footer>
        )}
      </div>

      <style jsx global>{`
                .hide-scrollbar {
                    -ms-overflow-style: none !important;
                    scrollbar-width: none !important;
                }
                .hide-scrollbar::-webkit-scrollbar {
                    display: none !important;
                }
            `}</style>
    </div>
  )
}
