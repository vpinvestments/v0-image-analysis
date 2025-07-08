import Link from "next/link"
import { FluidContainer } from "./fluid-container"
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  TrendingUp,
  Shield,
  Users,
  Award,
} from "lucide-react"

export function Footer() {
  return (
    <footer className="glass-card border-t border-white/20 dark:border-white/10 mt-16">
      <FluidContainer>
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center glow-effect">
                  <span className="text-white font-bold text-sm text-glow">VP</span>
                </div>
                <span className="font-bold text-xl text-gray-900 dark:text-white">VP Investments</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Professional cryptocurrency intelligence platform providing comprehensive market data, analysis tools,
                and expert insights for informed investment decisions.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                Market Data
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/todays-gem"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    Today's Gem
                  </Link>
                </li>
                <li>
                  <Link
                    href="/market-overview"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    Market Overview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/crypto-news"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    Crypto News
                  </Link>
                </li>
                <li>
                  <Link
                    href="/exchanges"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    Exchanges
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 dark:text-white flex items-center">
                <Shield className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                Services
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/vp-vault"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    VP Vault
                  </Link>
                </li>
                <li>
                  <Link
                    href="/vp-crypto-control"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    VP Crypto Control
                  </Link>
                </li>
                <li>
                  <Link
                    href="/retirement-planning"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    Retirement Planning
                  </Link>
                </li>
                <li>
                  <Link
                    href="/portfolio-calculator"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    Portfolio Calculator
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 dark:text-white flex items-center">
                <Users className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                Contact
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                  <Mail className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                  support@vpinvestments.com
                </li>
                <li className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                  <Phone className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                  +1 (555) 123-4567
                </li>
                <li className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                  <MapPin className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                  New York, NY
                </li>
                <li>
                  <Link
                    href="/customer-service"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    Customer Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-8 pt-8 border-t border-white/20 dark:border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <Award className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  © 2024 VP Investments. All rights reserved.
                </span>
              </div>
              <div className="flex space-x-6">
                <Link
                  href="/privacy"
                  className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/cookies"
                  className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </FluidContainer>
    </footer>
  )
}
