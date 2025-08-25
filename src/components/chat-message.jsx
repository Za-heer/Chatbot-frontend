import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Bot, User } from "lucide-react"

export default function ChatMessage({ message, sender, timestamp }) {
  const isUser = sender === "user"

  return (
    <div className={`flex gap-3 max-w-4xl w-full animate-message-slide-in ${isUser ? "flex-row-reverse" : ""}`}>
      <Avatar className="h-8 w-8 flex-shrink-0">
        <AvatarFallback
          className={isUser ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}
        >
          {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </AvatarFallback>
      </Avatar>

      <div className={`flex flex-col gap-1 ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`
            px-4 py-2 rounded-2xl max-w-md break-words
            ${
              isUser
                ? "bg-primary text-primary-foreground rounded-br-md"
                : "bg-card text-card-foreground rounded-bl-md border border-border"
            }
          `}
        >
          {message}
        </div>
        {timestamp && <span className="text-xs text-muted-foreground px-2">{timestamp}</span>}
      </div>
    </div>
  )
}
