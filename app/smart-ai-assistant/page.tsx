"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import {
  Brain,
  Send,
  User,
  Bot,
  TrendingUp,
  Shield,
  Zap,
  MessageSquare,
  Star,
  Trash2,
  Download,
  Bitcoin,
  BarChart3,
  Cpu,
  Coins,
} from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function SmartAIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your Smart AI Crypto & Investment Assistant. I specialize in cryptocurrency trading, mining, DeFi, portfolio management, and traditional investments. I can help you with technical analysis, market insights, mining strategies, and risk management. What would you like to explore today?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [apiSource, setApiSource] = useState<"groq" | "fallback" | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = inputValue
    setInputValue("")
    setIsTyping(true)

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentInput,
          conversationHistory: messages.slice(-6),
        }),
      })

      const data = await response.json()
      setApiSource(data.source)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: data.response || "I apologize, but I encountered an issue. Please try asking your question again.",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error calling AI API:", error)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content:
          "I'm experiencing some technical difficulties right now. Please try again in a moment, or feel free to ask about crypto trading strategies, mining operations, or investment principles.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setApiSource("fallback")
    } finally {
      setIsTyping(false)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        id: "1",
        type: "assistant",
        content:
          "Hello! I'm your Smart AI Crypto & Investment Assistant. I specialize in cryptocurrency trading, mining, DeFi, portfolio management, and traditional investments. I can help you with technical analysis, market insights, mining strategies, and risk management. What would you like to explore today?",
        timestamp: new Date(),
      },
    ])
    setApiSource(null)
  }

  const exportChat = () => {
    const chatText = messages
      .map(
        (msg) => `${msg.type === "user" ? "You" : "AI Assistant"} (${msg.timestamp.toLocaleString()}): ${msg.content}`,
      )
      .join("\n\n")

    const blob = new Blob([chatText], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `crypto-ai-chat-${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const cryptoQuestions = [
    "What's the best crypto trading strategy for beginners?",
    "How do I start Bitcoin mining in 2024?",
    "Should I invest in Ethereum or Bitcoin?",
    "What are the most profitable altcoins right now?",
    "How do I analyze crypto charts and technical indicators?",
    "What's the difference between PoW and PoS mining?",
    "How do I build a diversified crypto portfolio?",
    "What are the risks of DeFi investing?",
  ]

  const tradingQuestions = [
    "Explain crypto futures and derivatives trading",
    "What's the best time to buy/sell crypto?",
    "How do I set up stop-loss orders?",
    "What are the top crypto exchanges to use?",
    "How do I read candlestick charts?",
    "What's dollar-cost averaging in crypto?",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <Navigation />

      <main className="relative py-6 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl mr-4">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">Smart AI Crypto Assistant</h1>
                <p className="text-slate-400 mt-1">Specialized in Crypto Trading, Mining & Investments</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                <Bitcoin className="w-3 h-3 mr-1" />
                Crypto Expert
              </Badge>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                <Zap className="w-3 h-3 mr-1" />
                Live AI
              </Badge>
              {apiSource === "groq" && (
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                  <Star className="w-3 h-3 mr-1" />
                  Advanced AI
                </Badge>
              )}
            </div>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
            {/* Chat Interface */}
            <div className="xl:col-span-3">
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50 h-[700px] flex flex-col">
                <CardHeader className="border-b border-slate-700/50 py-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center">
                      <MessageSquare className="w-5 h-5 mr-2 text-blue-400" />
                      Crypto AI Assistant
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      {apiSource && (
                        <Badge variant="outline" className="text-xs">
                          {apiSource === "groq" ? "Live AI" : "Offline"}
                        </Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={exportChat}
                        className="text-slate-400 hover:text-white"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={clearChat} className="text-slate-400 hover:text-white">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`flex items-start space-x-3 max-w-[85%]`}>
                        {message.type === "assistant" && (
                          <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex-shrink-0">
                            <Bot className="w-4 h-4 text-white" />
                          </div>
                        )}
                        <div
                          className={`rounded-2xl p-4 ${
                            message.type === "user"
                              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white ml-auto"
                              : "bg-slate-800/80 text-slate-100 border border-slate-700/50"
                          }`}
                        >
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                          <p className="text-xs opacity-60 mt-2">{message.timestamp.toLocaleTimeString()}</p>
                        </div>
                        {message.type === "user" && (
                          <div className="p-2 bg-slate-700 rounded-full flex-shrink-0">
                            <User className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-4">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="border-t border-slate-700/50 p-4 bg-slate-900/90 backdrop-blur">
                  <div className="flex space-x-3">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask me about crypto trading, mining, DeFi, or investment strategies..."
                      className="flex-1 bg-slate-800/80 border-slate-600 text-white placeholder-slate-400 h-12"
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      disabled={isTyping}
                    />
                    <Button
                      onClick={handleSendMessage}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 h-12"
                      disabled={!inputValue.trim() || isTyping}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="xl:col-span-2 space-y-6">
              {/* Crypto Quick Questions */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-lg flex items-center">
                    <Bitcoin className="w-5 h-5 mr-2 text-orange-400" />
                    Crypto Questions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {cryptoQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full text-left justify-start h-auto p-3 text-xs bg-slate-800/50 border-slate-600 text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-blue-500/50"
                      onClick={() => setInputValue(question)}
                      disabled={isTyping}
                    >
                      {question}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              {/* Trading Questions */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-lg flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-green-400" />
                    Trading Questions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {tradingQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full text-left justify-start h-auto p-3 text-xs bg-slate-800/50 border-slate-600 text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-green-500/50"
                      onClick={() => setInputValue(question)}
                      disabled={isTyping}
                    >
                      {question}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              {/* AI Capabilities */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-lg flex items-center">
                    <Brain className="w-5 h-5 mr-2 text-purple-400" />
                    AI Expertise
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Bitcoin className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-medium text-sm">Crypto Trading</h4>
                      <p className="text-slate-400 text-xs">Technical analysis, chart patterns, trading strategies</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Cpu className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-medium text-sm">Crypto Mining</h4>
                      <p className="text-slate-400 text-xs">Mining hardware, profitability, pool selection</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Coins className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-medium text-sm">DeFi & Staking</h4>
                      <p className="text-slate-400 text-xs">Yield farming, liquidity pools, staking rewards</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-medium text-sm">Risk Management</h4>
                      <p className="text-slate-400 text-xs">Portfolio allocation, security best practices</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Market Stats */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-lg flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                    Live Market Data
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Bitcoin className="w-4 h-4 text-orange-400" />
                      <span className="text-slate-300 text-sm">Bitcoin</span>
                    </div>
                    <span className="text-green-400 text-sm font-medium">+2.4%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                      <span className="text-slate-300 text-sm">Ethereum</span>
                    </div>
                    <span className="text-green-400 text-sm font-medium">+1.8%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                      <span className="text-slate-300 text-sm">BNB</span>
                    </div>
                    <span className="text-red-400 text-sm font-medium">-0.5%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                      <span className="text-slate-300 text-sm">Solana</span>
                    </div>
                    <span className="text-green-400 text-sm font-medium">+3.2%</span>
                  </div>
                </CardContent>
              </Card>

              {/* Upgrade Card */}
              <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-xl border-blue-500/30">
                <CardContent className="p-6 text-center">
                  <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full w-fit mx-auto mb-4">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Upgrade to Pro</h3>
                  <p className="text-slate-300 text-sm mb-4">
                    Get unlimited AI conversations, advanced crypto analysis, and real-time alerts
                  </p>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                    Upgrade Now
                  </Button>
                  <div className="text-xs text-slate-400 mt-2">
                    {apiSource === "groq" && "✅ Connected to Advanced AI"}
                    {apiSource === "fallback" && "⚠️ Using offline responses"}
                    {!apiSource && "🤖 AI Assistant Ready"}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
