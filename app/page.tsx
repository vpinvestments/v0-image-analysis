import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, BarChart3, Lock, TrendingUp, Shield, Zap } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
                Professional Cryptocurrency <span className="text-blue-600">Investment Solutions</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg">
                Secure, reliable, and profitable cryptocurrency investment strategies backed by expert analysis and
                cutting-edge technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/vp-vault">Explore VP Vault</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/todays-gem">
                    Today's Gem <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/hero-image.png"
                alt="VP Investments cryptocurrency dashboard"
                width={600}
                height={400}
                className="rounded-lg shadow-xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Premium Services</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive investment solutions designed for both beginners and experienced traders
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* VP Vault */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100">
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">VP Vault</h3>
              <p className="text-gray-600 mb-4">
                Secure multi-signature cryptocurrency storage with professional portfolio management and regular
                returns.
              </p>
              <Link
                href="/vp-vault"
                className="text-blue-600 font-medium flex items-center hover:text-blue-700 transition-colors"
              >
                Learn more <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* VP Crypto Control */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100">
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">VP Crypto Control</h3>
              <p className="text-gray-600 mb-4">
                Advanced trading algorithms and expert market analysis for maximizing your cryptocurrency investments.
              </p>
              <Link
                href="/vp-crypto-control"
                className="text-blue-600 font-medium flex items-center hover:text-blue-700 transition-colors"
              >
                Learn more <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* Today's Gem */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100">
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Today's Gem</h3>
              <p className="text-gray-600 mb-4">
                Daily cryptocurrency analysis highlighting the most promising investment opportunities in the market.
              </p>
              <Link
                href="/todays-gem"
                className="text-blue-600 font-medium flex items-center hover:text-blue-700 transition-colors"
              >
                View today's pick <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose VP Investments</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              We combine expertise, security, and innovation to deliver exceptional investment results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-4">
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Maximum Security</h3>
              <p className="text-gray-600">
                Multi-signature protection and cold storage solutions to keep your investments safe at all times.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Analysis</h3>
              <p className="text-gray-600">
                Professional traders with years of experience in cryptocurrency markets and technical analysis.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Innovative Technology</h3>
              <p className="text-gray-600">
                Cutting-edge trading algorithms and portfolio management tools for optimal performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Optimize Your Crypto Investments?</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Join thousands of investors who trust VP Investments for their cryptocurrency portfolio management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/portfolio-calculator">Try Our Portfolio Calculator</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white hover:bg-blue-700"
              asChild
            >
              <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                Get Crypto Signals
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Latest Resources */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Latest Resources</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Stay informed with our latest market analysis and investment tools
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link href="/todays-gem" className="group">
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                <div className="h-48 bg-blue-100 flex items-center justify-center">
                  <TrendingUp className="h-12 w-12 text-blue-600" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    Today's Gem Analysis
                  </h3>
                  <p className="text-gray-600">
                    Our daily pick for the most promising cryptocurrency investment opportunity.
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/crypto-news" className="group">
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                <div className="h-48 bg-blue-100 flex items-center justify-center">
                  <Zap className="h-12 w-12 text-blue-600" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    Crypto News
                  </h3>
                  <p className="text-gray-600">
                    Stay updated with the latest news and developments in the cryptocurrency world.
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/market-analysis" className="group">
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                <div className="h-48 bg-blue-100 flex items-center justify-center">
                  <BarChart3 className="h-12 w-12 text-blue-600" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    Market Analysis
                  </h3>
                  <p className="text-gray-600">
                    In-depth technical analysis and market insights from our expert traders.
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
