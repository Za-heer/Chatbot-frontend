"use client"

import { Button } from "./ui/button"
import { Menu, X, Bot, Home, Info, Mail } from "lucide-react"

export default function ChatSidebar({ isOpen, onToggle }) {
  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden bg-sidebar/80 backdrop-blur-sm hover:bg-sidebar-accent"
        onClick={onToggle}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onToggle} />}

      {/* Sidebar */}
      <div
        className={`
          fixed md:relative top-0 left-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
            <div className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-sidebar-accent" />
              <span className="font-semibold text-sidebar-foreground">MyBot AI</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-sidebar-foreground hover:bg-sidebar-accent"
              onClick={onToggle}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              <li>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-primary/90 hover:text-sidebar-accent-foreground"
                >
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Button>
              </li>
              <li>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-primary/90 hover:text-sidebar-accent-foreground"
                >
                  <Info className="h-4 w-4 mr-2" />
                  About
                </Button>
              </li>
              <li>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-primary/90 hover:text-sidebar-accent-foreground"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Contact
                </Button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}
