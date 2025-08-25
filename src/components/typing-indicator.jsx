import { Avatar, AvatarFallback } from "./ui/avatar"
import { Bot } from "lucide-react"

export default function TypingIndicator() {
  return (
    <div className="flex gap-3 max-w-4xl w-full message-slide-in">
      <Avatar className="h-8 w-8 flex-shrink-0">
        <AvatarFallback className="bg-secondary text-secondary-foreground">
          <Bot className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>

      <div className="bg-card text-card-foreground px-4 py-3 rounded-2xl rounded-bl-md border border-border">
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-muted-foreground rounded-full typing-indicator"></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full typing-indicator"></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full typing-indicator"></div>
        </div>
      </div>
    </div>
  )
}
