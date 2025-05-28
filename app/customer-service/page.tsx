"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MessageCircle, Clock, CheckCircle, HelpCircle, FileText, Users, Menu, X } from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"
import Link from "next/link"

export default function CustomerServicePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <FluidContainer>
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">VP</span>
              </div>
              <span className="font-bold text-xl text-gray-900">VP Investments</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                Home
              </Link>
              <Link href="/planning-advice" className="text-gray-600 hover:text-blue-600 transition-colors">
                Planning Tools
              </Link>
              <Link href="/market-analysis" className="text-gray-600 hover:text-blue-600 transition-colors">
                Market Analysis
              </Link>
              <Link href="/crypto-rankings" className="text-gray-600 hover:text-blue-600 transition-colors">
                Crypto Rankings
              </Link>
              <Link href="/customer-service" className="text-blue-600 font-medium">
                Support
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" asChild>
                <Link href="/portfolio-calculator">Portfolio Calculator</Link>
              </Button>
              <Button asChild>
                <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                  Get Signals
                </a>
              </Button>
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t bg-white">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <Link
                  href="/"
                  className="block px-3 py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/planning-advice"
                  className="block px-3 py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Planning Tools
                </Link>
                <Link
                  href="/market-analysis"
                  className="block px-3 py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Market Analysis
                </Link>
                <Link
                  href="/crypto-rankings"
                  className="block px-3 py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Crypto Rankings
                </Link>
                <Link
                  href="/customer-service"
                  className="block px-3 py-2 text-blue-600 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Support
                </Link>
                <div className="px-3 py-2 space-y-2">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/portfolio-calculator">Portfolio Calculator</Link>
                  </Button>
                  <Button className="w-full" asChild>
                    <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                      Get Signals
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </FluidContainer>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <FluidContainer>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Customer Support & Service</h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-6 max-w-3xl mx-auto">
              Professional support team available 24/7 to help you with all your cryptocurrency investment needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="tel:+1-800-VP-INVEST">Call Now</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-blue-600"
                asChild
              >
                <a href="mailto:support@vpinvestments.com">Email Support</a>
              </Button>
            </div>
          </div>
        </FluidContainer>
      </div>

      <FluidContainer className="py-12">
        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle>Phone Support</CardTitle>
              <CardDescription>Speak directly with our expert support team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-lg">+1-800-VP-INVEST</p>
                  <p className="text-gray-600">24/7 Support Hotline</p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Clock className="h-4 w-4 text-green-500" />
                  <Badge variant="secondary" className="bg-green-100 text-green-600">
                    Available Now
                  </Badge>
                </div>
                <Button className="w-full" asChild>
                  <a href="tel:+1-800-VP-INVEST">Call Now</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle>Email Support</CardTitle>
              <CardDescription>Get detailed help via email within 2 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-lg">support@vpinvestments.com</p>
                  <p className="text-gray-600">Professional Support Team</p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <Badge variant="secondary" className="bg-blue-100 text-blue-600">
                    2 Hour Response
                  </Badge>
                </div>
                <Button variant="outline" className="w-full" asChild>
                  <a href="mailto:support@vpinvestments.com">Send Email</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle>Live Chat</CardTitle>
              <CardDescription>Instant messaging with our support agents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-lg">Live Chat Widget</p>
                  <p className="text-gray-600">Instant Response</p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Clock className="h-4 w-4 text-green-500" />
                  <Badge variant="secondary" className="bg-green-100 text-green-600">
                    Online Now
                  </Badge>
                </div>
                <Button variant="outline" className="w-full">
                  Start Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Send Us a Message</CardTitle>
            <CardDescription>
              Fill out the form below and our support team will get back to you within 2 hours
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <Input id="firstName" placeholder="Enter your first name" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <Input id="lastName" placeholder="Enter your last name" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <Input id="email" type="email" placeholder="Enter your email address" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <Input id="phone" type="tel" placeholder="Enter your phone number" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <Input id="subject" placeholder="What can we help you with?" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <Textarea id="message" rows={6} placeholder="Please describe your question or issue in detail..." />
              </div>
              <Button type="submit" size="lg" className="w-full md:w-auto">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center">
              <HelpCircle className="h-6 w-6 mr-2" />
              Frequently Asked Questions
            </CardTitle>
            <CardDescription>Quick answers to common questions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="border-b pb-4">
                <h3 className="font-semibold text-lg mb-2">How do I get started with VP Investments?</h3>
                <p className="text-gray-600">
                  Getting started is easy! Simply register for our crypto signals service, use our portfolio calculator
                  to plan your investments, or contact our team for personalized guidance.
                </p>
              </div>
              <div className="border-b pb-4">
                <h3 className="font-semibold text-lg mb-2">What security measures do you have in place?</h3>
                <p className="text-gray-600">
                  We use bank-grade security including multi-signature wallets, cold storage protection, and
                  institutional-level encryption to keep your assets safe.
                </p>
              </div>
              <div className="border-b pb-4">
                <h3 className="font-semibold text-lg mb-2">How accurate are your trading signals?</h3>
                <p className="text-gray-600">
                  Our professional trading signals have a proven track record with detailed analysis and risk management
                  strategies. Past performance results are available to registered users.
                </p>
              </div>
              <div className="border-b pb-4">
                <h3 className="font-semibold text-lg mb-2">Do you offer customer support?</h3>
                <p className="text-gray-600">
                  Yes! We provide 24/7 customer support via phone, email, and live chat. Our expert team is always ready
                  to help with any questions or issues.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">What cryptocurrencies do you support?</h3>
                <p className="text-gray-600">
                  We support all major cryptocurrencies including Bitcoin, Ethereum, and the top 50 cryptocurrencies by
                  market cap. Our analysis covers the entire crypto market.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">24/7 Availability</h3>
            <p className="text-gray-600">Round-the-clock support whenever you need assistance</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
            <p className="text-gray-600">Knowledgeable professionals with crypto expertise</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Quick Response</h3>
            <p className="text-gray-600">Fast resolution times for all support requests</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Documentation</h3>
            <p className="text-gray-600">Comprehensive guides and resources available</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Immediate Assistance?</h2>
          <p className="text-xl text-blue-100 mb-6">
            Our support team is standing by to help you with any questions or concerns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="tel:+1-800-VP-INVEST">Call Support Now</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                Get Started Today
              </a>
            </Button>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
