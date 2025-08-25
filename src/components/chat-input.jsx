"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Send } from "lucide-react"

export default function ChatInput({ onSendMessage, disabled }) {
  const [message, setMessage] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim() && !disabled) {
      onSendMessage(message.trim())
      setMessage("")
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-4xl">
      <Input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Type your message..."
        disabled={disabled}
        className="flex-1 bg-input border-border focus:ring-ring focus:border-ring transition-colors"
      />
      <Button
        type="submit"
        disabled={!message.trim() || disabled}
        className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 hover:scale-105"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  )
}
