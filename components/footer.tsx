import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-blue-400">VP Investments</h3>
            <p className="text-gray-300 text-sm">
              Your trusted partner in cryptocurrency investments and financial planning. Building wealth through
              innovative investment strategies.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/vp-vault" className="text-gray-300 hover:text-blue-400 transition-colors">
                  VP Vault
                </Link>
              </li>
              <li>
                <Link href="/vp-crypto-control" className="text-gray-300 hover:text-blue-400 transition-colors">
                  VP Crypto Control
                </Link>
              </li>
              <li>
                <Link href="/planning-advice" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Financial Planning
                </Link>
              </li>
              <li>
                <Link href="/portfolio-calculator" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Portfolio Calculator
                </Link>
              </li>
              <li>
                <Link href="/retirement-planning" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Retirement Planning
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/todays-gem" className="text-gray-300 hover:text-blue-400 transition-colors font-medium">
                  Today's Gem ⭐
                </Link>
              </li>
              <li>
                <Link href="/market-overview" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Market Overview
                </Link>
              </li>
              <li>
                <Link href="/exchanges" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Exchange Comparison
                </Link>
              </li>
              <li>
                <Link href="/market-analysis" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Market Analysis
                </Link>
              </li>
              <li>
                <Link href="/crypto-rankings" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Crypto Rankings
                </Link>
              </li>
              <li>
                <Link href="/risk-assessment" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Risk Assessment
                </Link>
              </li>
              <li>
                <Link href="/dca-planner" className="text-gray-300 hover:text-blue-400 transition-colors">
                  DCA Planner
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">1-800-VP-INVEST</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">support@vp-investments.eu</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-blue-400 mt-0.5" />
                <span className="text-gray-300">242, Basarabia Blvd, Bucharest, RO</span>
              </div>
            </div>
            <Link
              href="/customer-service"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm transition-colors"
            >
              Get Support
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">© 2024 VP Investments. All rights reserved.</div>
            <div className="flex space-x-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                Cookie Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
