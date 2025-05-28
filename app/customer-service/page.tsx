"use client"
import {
  Search,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  HelpCircle,
  FileText,
  Users,
  Shield,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import { FluidContainer } from "@/components/fluid-container"

interface FAQItem {
  question: string
  answer: string
}

export default function CustomerServicePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)

  const faqItems: FAQItem[] = [
    {
      question: "How do I get started with VP Investments?",
      answer:
        "Getting started is easy! Simply visit our registration page at cryptosignals.ro/register to create your account. Choose from our Crypto Signals, VP Vault, or VP Crypto Control services based on your investment goals.",
    },
    {
      question: "What is the difference between your services?",
      answer:
        "Crypto Signals provides trading signals and market analysis. VP Vault is a managed cryptocurrency portfolio with multi-signature security. VP Crypto Control offers professional team trading with 1:10 leverage directly in your account.",
    },
    {
      question: "How secure are my funds with VP Investments?",
      answer:
        "Security is our top priority. VP Vault uses multi-signature wallets where you hold one key and we hold another. VP Crypto Control only has trading permissions through API keys with no withdrawal access. Your funds always remain in your control.",
    },
    {
      question: "What are your trading hours?",
      answer:
        "Cryptocurrency markets operate 24/7, and our trading team monitors markets around the clock. Our customer service is available Monday-Friday 9:00 AM - 6:00 PM EST, with 24/7 trading support for premium clients.",
    },
    {
      question: "How do I contact support?",
      answer:
        "You can reach us via email at support@vpinvestments.com, phone at +40 750 228 948, or through our live chat feature. Premium clients have access to priority support channels.",
    },
    {
      question: "What cryptocurrencies do you support?",
      answer:
        "We primarily focus on Bitcoin and major altcoins including Ethereum, Binance Coin, Cardano, and other top-tier cryptocurrencies. Our portfolio selection is based on thorough market analysis and risk assessment.",
    },
    {
      question: "Can I withdraw my funds at any time?",
      answer:
        "Yes, you maintain full control of your funds. For VP Vault, withdrawals require both your signature and ours for security. For VP Crypto Control, you can withdraw directly from your trading platform as we only have trading permissions.",
    },
    {
      question: "Do you offer educational resources?",
      answer:
        "We provide market analysis, trading guides, educational webinars, and personalized coaching for premium clients. Our goal is to help you understand the cryptocurrency market and make informed decisions.",
    },
  ]

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full bg-white shadow-lg">
        {/* Top Navigation Bar */}
        <div className="bg-blue-700 text-white text-sm">
          <FluidContainer>
            <div className="flex justify-between items-center py-2">
              <div className="flex items-center space-x-4">
                <span className="text-xl font-bold">VP INVESTMENTS</span>
              </div>
              <div className="hidden md:flex items-center space-x-6">
                <a href="/customer-service" className="hover:underline font-semibold">
                  CUSTOMER SERVICE
                </a>
                <span>|</span>
                <a href="#" className="hover:underline">
                  PROFILE
                </a>
                <span>|</span>
                <a href="https://cryptosignals.ro/register" className="hover:underline">
                  Deschide Cont
                </a>
                <span>|</span>
                <a href="#" className="hover:underline">
                  VP ASSISTANT
                </a>
                <span>|</span>
                <a href="#" className="hover:underline">
                  LOG IN
                </a>
              </div>
              <div className="hidden md:flex items-center">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Cum te putem ajuta?"
                    className="w-64 pl-4 pr-10 py-1 rounded-full text-black"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                </div>
              </div>
            </div>
          </FluidContainer>
        </div>

        {/* Main Navigation */}
        <nav className="text-white" style={{ backgroundColor: "#27ae60" }}>
          <FluidContainer>
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-2">
                <a href="/" className="hover:text-green-200 font-medium">
                  ← Back to Home
                </a>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 rounded-md hover:bg-green-600 transition-colors"
                  aria-label="Toggle mobile menu"
                >
                  {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex space-x-8">
                <a href="/" className="hover:text-green-200 font-medium">
                  Home
                </a>
                <a href="/market-analysis" className="hover:text-green-200 font-medium">
                  Market Analysis
                </a>
                <a href="#" className="hover:text-green-200 font-medium">
                  Products
                </a>
                <a href="#" className="hover:text-green-200 font-medium">
                  About
                </a>
              </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="md:hidden border-t border-green-600 py-4">
                <div className="space-y-4">
                  <a href="/" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                    Home
                  </a>
                  <a
                    href="/market-analysis"
                    className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors"
                  >
                    Market Analysis
                  </a>
                  <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                    Products
                  </a>
                  <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                    About
                  </a>
                </div>
              </div>
            )}
          </FluidContainer>
        </nav>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-16">
          <FluidContainer>
            <div className="text-center">
              <h1 className="text-4xl lg:text-5xl font-light mb-4">Customer Service & Support</h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                We're here to help you succeed with your cryptocurrency investments. Get the support you need, when you
                need it.
              </p>
            </div>
          </FluidContainer>
        </div>

        {/* Contact Options */}
        <div className="bg-white py-16">
          <FluidContainer>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-light text-gray-900 mb-4">Get in Touch</h2>
              <p className="text-lg text-gray-600">Choose the best way to reach our support team</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {/* Phone Support */}
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl text-gray-900">Phone Support</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center text-center space-y-4">
                  <p className="text-gray-600">Speak directly with our support team</p>
                  <div className="space-y-2">
                    <p className="font-semibold text-gray-900">+40 750 228 948</p>
                    <p className="text-sm text-gray-500">Mon-Fri: 9:00 AM - 6:00 PM EST</p>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700 w-full">Call Now</Button>
                </CardContent>
              </Card>

              {/* Email Support */}
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-8 w-8 text-green-600" />
                  </div>
                  <CardTitle className="text-xl text-gray-900">Email Support</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center text-center space-y-4">
                  <p className="text-gray-600">Send us a detailed message</p>
                  <div className="space-y-2">
                    <p className="font-semibold text-gray-900">support@vpinvestments.com</p>
                    <p className="text-sm text-gray-500">Response within 24 hours</p>
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700 w-full">Send Email</Button>
                </CardContent>
              </Card>

              {/* Live Chat */}
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="h-8 w-8 text-purple-600" />
                  </div>
                  <CardTitle className="text-xl text-gray-900">Live Chat</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center text-center space-y-4">
                  <p className="text-gray-600">Chat with us in real-time</p>
                  <div className="space-y-2">
                    <p className="font-semibold text-gray-900">Available 24/7</p>
                    <p className="text-sm text-gray-500">Instant responses</p>
                  </div>
                  <Button className="bg-purple-600 hover:bg-purple-700 w-full">Start Chat</Button>
                </CardContent>
              </Card>
            </div>
          </FluidContainer>
        </div>

        {/* Support Categories */}
        <div className="bg-gray-50 py-16">
          <FluidContainer>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-light text-gray-900 mb-4">How Can We Help?</h2>
              <p className="text-lg text-gray-600">Browse our support categories</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <HelpCircle className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">Getting Started</h3>
                  <p className="text-sm text-gray-600">Account setup, registration, and first steps</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">Security & Safety</h3>
                  <p className="text-sm text-gray-600">Account security, API keys, and wallet safety</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">Trading Services</h3>
                  <p className="text-sm text-gray-600">Signals, VP Vault, and Crypto Control support</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <FileText className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">Billing & Payments</h3>
                  <p className="text-sm text-gray-600">Subscription management and payment issues</p>
                </CardContent>
              </Card>
            </div>
          </FluidContainer>
        </div>

        {/* FAQ Section */}
        <div className="bg-white py-16">
          <FluidContainer>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-light text-gray-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-gray-600">Find quick answers to common questions</p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {faqItems.map((item, index) => (
                <Card key={index} className="border border-gray-200">
                  <CardHeader
                    className="cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-gray-900 text-left">{item.question}</h3>
                      {expandedFAQ === index ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                  </CardHeader>
                  {expandedFAQ === index && (
                    <CardContent className="pt-0">
                      <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">Can't find what you're looking for?</p>
              <Button className="bg-blue-600 hover:bg-blue-700">Contact Support</Button>
            </div>
          </FluidContainer>
        </div>

        {/* Business Hours */}
        <div className="bg-gray-50 py-16">
          <FluidContainer>
            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <Clock className="h-16 w-16 text-blue-600 mx-auto mb-6" />
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">Business Hours</h2>

                <div className="space-y-4 text-left">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-900">Customer Service</span>
                    <span className="text-gray-600">Mon-Fri: 9:00 AM - 6:00 PM EST</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-900">Trading Support</span>
                    <span className="text-gray-600">24/7 for Premium Clients</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-900">Live Chat</span>
                    <span className="text-gray-600">24/7 Automated + Live Support</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-900">Emergency Support</span>
                    <span className="text-gray-600">24/7 for Critical Issues</span>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Note:</strong> Cryptocurrency markets operate 24/7. Our trading systems monitor markets
                    continuously, and urgent trading-related issues are handled around the clock.
                  </p>
                </div>
              </div>
            </div>
          </FluidContainer>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-16">
          <FluidContainer>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-4">VP INVESTMENTS</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Professional cryptocurrency trading and investment solutions with cutting-edge blockchain technology
                  and expert portfolio management.
                </p>
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="/" className="text-gray-300 hover:text-white transition-colors text-sm">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="/market-analysis" className="text-gray-300 hover:text-white transition-colors text-sm">
                      Market Analysis
                    </a>
                  </li>
                  <li>
                    <a href="/customer-service" className="text-gray-300 hover:text-white transition-colors text-sm">
                      Customer Service
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
                <ul className="space-y-2">
                  <li className="text-gray-300 text-sm">
                    <Mail className="h-4 w-4 inline mr-2" />
                    support@vpinvestments.com
                  </li>
                  <li className="text-gray-300 text-sm">
                    <Phone className="h-4 w-4 inline mr-2" />
                    +40 750 228 948
                  </li>
                </ul>
              </div>

              {/* Business Hours */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white mb-4">Business Hours</h4>
                <div className="text-gray-300 text-sm space-y-1">
                  <p>Mon-Fri: 9:00 AM - 6:00 PM EST</p>
                  <p>24/7 Trading Support Available</p>
                </div>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-800 mt-12 pt-8">
              <div className="text-center">
                <div className="text-gray-400 text-sm">© 2024 VP Investments. All rights reserved.</div>
              </div>
            </div>
          </FluidContainer>
        </footer>
      </div>
    </div>
  )
}
