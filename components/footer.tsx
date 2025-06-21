import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Globe, Shield, Award } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white border-t border-slate-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Company Brand */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-blue-400 mb-3">VP Investments</h2>
              <p className="text-slate-300 text-base leading-relaxed max-w-md">
                Europe's leading cryptocurrency investment platform. Providing professional-grade tools, analysis, and
                portfolio management solutions for modern investors.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-400" />
                <span className="text-sm text-slate-300">EU Regulated</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-yellow-400" />
                <span className="text-sm text-slate-300">ISO 27001</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-blue-400" />
                <span className="text-sm text-slate-300">25+ Countries</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <Link href="#" className="p-2 bg-slate-800 hover:bg-blue-600 rounded-lg transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-slate-800 hover:bg-blue-600 rounded-lg transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-slate-800 hover:bg-blue-600 rounded-lg transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-slate-800 hover:bg-blue-600 rounded-lg transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Products & Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Products & Services</h3>
            <div className="space-y-3">
              <Link href="/vp-vault" className="block text-slate-300 hover:text-blue-400 transition-colors text-sm">
                VP Vault - Premium Storage
              </Link>
              <Link
                href="/vp-crypto-control"
                className="block text-slate-300 hover:text-blue-400 transition-colors text-sm"
              >
                VP Crypto Control
              </Link>
              <Link
                href="/dashboard/trading-apis"
                className="block text-slate-300 hover:text-blue-400 transition-colors text-sm"
              >
                Multi-Exchange Trading
              </Link>
              <Link
                href="/portfolio-calculator"
                className="block text-slate-300 hover:text-blue-400 transition-colors text-sm"
              >
                Portfolio Calculator
              </Link>
              <Link
                href="/retirement-planning"
                className="block text-slate-300 hover:text-blue-400 transition-colors text-sm"
              >
                Retirement Planning
              </Link>
              <Link
                href="/risk-assessment"
                className="block text-slate-300 hover:text-blue-400 transition-colors text-sm"
              >
                Risk Assessment
              </Link>
            </div>
          </div>

          {/* Market Data & Tools */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Market Data & Tools</h3>
            <div className="space-y-3">
              <Link href="/todays-gem" className="block text-slate-300 hover:text-blue-400 transition-colors text-sm">
                Today's Gem ⭐
              </Link>
              <Link
                href="/crypto-rankings"
                className="block text-slate-300 hover:text-blue-400 transition-colors text-sm"
              >
                Crypto Rankings
              </Link>
              <Link
                href="/market-analysis"
                className="block text-slate-300 hover:text-blue-400 transition-colors text-sm"
              >
                Market Analysis
              </Link>
              <Link
                href="/crypto-converter"
                className="block text-slate-300 hover:text-blue-400 transition-colors text-sm"
              >
                Crypto Converter
              </Link>
              <Link href="/exchanges" className="block text-slate-300 hover:text-blue-400 transition-colors text-sm">
                Exchange Comparison
              </Link>
              <Link href="/dca-planner" className="block text-slate-300 hover:text-blue-400 transition-colors text-sm">
                DCA Strategy Planner
              </Link>
            </div>
          </div>

          {/* Support & Contact */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Support & Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="h-4 w-4 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-300 text-sm">24/7 Support</p>
                  <p className="text-white text-sm font-medium">1-800-VP-INVEST</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-4 w-4 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-300 text-sm">Email Support</p>
                  <p className="text-white text-sm font-medium">support@vp-investments.eu</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-300 text-sm">European HQ</p>
                  <p className="text-white text-sm font-medium">
                    242 Basarabia Blvd
                    <br />
                    Bucharest, Romania
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/customer-service"
              className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Get Support
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-sm text-slate-400">
              © 2024 VP Investments. All rights reserved. | Licensed in Romania & EU
            </div>
            <div className="flex flex-wrap justify-center lg:justify-end space-x-6 text-sm">
              <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                Risk Disclosure
              </Link>
              <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                Cookie Policy
              </Link>
              <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                Compliance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
