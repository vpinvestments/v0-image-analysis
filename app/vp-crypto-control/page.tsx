"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, Shield, DollarSign, CheckCircle, AlertTriangle, Lock, Target } from "lucide-react"
import Link from "next/link"

export default function VPCryptoControlPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-900 dark:bg-gray-900">
      {/* Overview Section */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white mb-6">Your Funds, Our Expertise</h2>
          <p className="text-xl text-gray-300 dark:text-gray-300 max-w-3xl mx-auto">
            VP Crypto Control allows you to benefit from our professional trading expertise while keeping your funds
            secure in your own exchange account. We trade on your behalf using API keys with trading permissions only.
          </p>
        </div>

        {/* How It Works */}
        <div className="bg-gray-800 dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8 border-gray-700 dark:border-gray-700">
          <h2 className="text-3xl font-bold text-center mb-8 text-white dark:text-white">
            How VP Crypto Control Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white dark:text-white">Setup Your Account</h3>
              <p className="text-gray-300 dark:text-gray-300">
                Open an account with a supported exchange and fund it with your desired trading capital.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white dark:text-white">Provide API Keys</h3>
              <p className="text-gray-300 dark:text-gray-300">
                Generate trading-only API keys (no withdrawal permissions) and securely share them with us.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white dark:text-white">We Trade for You</h3>
              <p className="text-gray-300 dark:text-gray-300">
                Our expert traders execute strategies on your account using advanced algorithms and market analysis.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">4</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white dark:text-white">Profit Sharing</h3>
              <p className="text-gray-300 dark:text-gray-300">
                We charge quarterly fees only from the profits generated, ensuring our interests align with yours.
              </p>
            </div>
          </div>
        </div>

        {/* Trading Strategies */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-white dark:text-white">
            Advanced Trading Strategies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow bg-gray-800 dark:bg-gray-800 border-gray-700 dark:border-gray-700">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-white dark:text-white">Momentum Trading</CardTitle>
                <CardDescription className="text-gray-300 dark:text-gray-300">
                  Capitalize on strong price movements and market trends using advanced momentum indicators.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center text-gray-300 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    RSI and MACD analysis
                  </li>
                  <li className="flex items-center text-gray-300 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Volume confirmation
                  </li>
                  <li className="flex items-center text-gray-300 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Breakout detection
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-gray-800 dark:bg-gray-800 border-gray-700 dark:border-gray-700">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-white dark:text-white">Arbitrage Trading</CardTitle>
                <CardDescription className="text-gray-300 dark:text-gray-300">
                  Exploit price differences across multiple exchanges for risk-free profits.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center text-gray-300 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Cross-exchange monitoring
                  </li>
                  <li className="flex items-center text-gray-300 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Automated execution
                  </li>
                  <li className="flex items-center text-gray-300 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Low-risk opportunities
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-gray-800 dark:bg-gray-800 border-gray-700 dark:border-gray-700">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-white dark:text-white">Mean Reversion</CardTitle>
                <CardDescription className="text-gray-300 dark:text-gray-300">
                  Identify oversold/overbought conditions and trade the return to average prices.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center text-gray-300 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Bollinger Bands analysis
                  </li>
                  <li className="flex items-center text-gray-300 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Statistical modeling
                  </li>
                  <li className="flex items-center text-gray-300 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Risk-adjusted entries
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <Card className="hover:shadow-lg transition-shadow bg-gray-800 dark:bg-gray-800 border-gray-700 dark:border-gray-700">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-white dark:text-white">Your Funds Stay Safe</CardTitle>
              <CardDescription className="text-gray-300 dark:text-gray-300">
                Your capital remains in your own exchange account. We cannot deposit or withdraw funds.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-300 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Trading-only API permissions
                </li>
                <li className="flex items-center text-sm text-gray-300 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  No withdrawal access
                </li>
                <li className="flex items-center text-sm text-gray-300 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Full account control retained
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow bg-gray-800 dark:bg-gray-800 border-gray-700 dark:border-gray-700">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-white dark:text-white">Professional Trading</CardTitle>
              <CardDescription className="text-gray-300 dark:text-gray-300">
                Benefit from our team's expertise and advanced trading algorithms for optimal performance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-300 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Expert trading strategies
                </li>
                <li className="flex items-center text-sm text-gray-300 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Advanced algorithms
                </li>
                <li className="flex items-center text-sm text-gray-300 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  24/7 market monitoring
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow bg-gray-800 dark:bg-gray-800 border-gray-700 dark:border-gray-700">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle className="text-white dark:text-white">Performance-Based Fees</CardTitle>
              <CardDescription className="text-gray-300 dark:text-gray-300">
                We only charge quarterly fees from the profits we generate, aligning our success with yours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-300 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Quarterly profit sharing
                </li>
                <li className="flex items-center text-sm text-gray-300 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  No hidden fees
                </li>
                <li className="flex items-center text-sm text-gray-300 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Transparent reporting
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Security & Trust */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-center mb-8 text-white dark:text-white">Security & Trust</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-gray-800 dark:bg-gray-800 border-gray-700 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center text-white dark:text-white">
                  <Lock className="h-5 w-5 mr-2" />
                  API Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-white dark:text-white">Trading-Only Permissions</p>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        API keys are configured with trading permissions only - no deposit or withdrawal access.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-white dark:text-white">IP Whitelisting</p>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        API access is restricted to our secure trading servers with whitelisted IP addresses.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-white dark:text-white">Encrypted Storage</p>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        All API credentials are encrypted and stored in secure, isolated environments.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 dark:bg-gray-800 border-gray-700 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center text-white dark:text-white">
                  <Target className="h-5 w-5 mr-2" />
                  Performance Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-white dark:text-white">Real-Time Monitoring</p>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        Track your account performance in real-time through our secure dashboard.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-white dark:text-white">Detailed Reports</p>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        Receive comprehensive quarterly reports with detailed trade analysis and performance metrics.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-white dark:text-white">Risk Management</p>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        Advanced risk management protocols protect your capital with stop-losses and position sizing.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-white dark:text-white">Track Record & Performance</h2>
          <div className="bg-gray-800 dark:bg-gray-800 rounded-lg shadow-lg p-8 border-gray-700 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">87.3%</div>
                <p className="text-gray-300 dark:text-gray-300">Win Rate</p>
                <p className="text-sm text-gray-500 mt-1">Last 12 months</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">+142%</div>
                <p className="text-gray-300 dark:text-gray-300">Average Annual Return</p>
                <p className="text-sm text-gray-500 mt-1">Since inception</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">0.23</div>
                <p className="text-gray-300 dark:text-gray-300">Sharpe Ratio</p>
                <p className="text-sm text-gray-500 mt-1">Risk-adjusted returns</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">-8.4%</div>
                <p className="text-gray-300 dark:text-gray-300">Max Drawdown</p>
                <p className="text-sm text-gray-500 mt-1">Worst period</p>
              </div>
            </div>
            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-4 text-white dark:text-white">Monthly Performance Breakdown</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  { month: "Jan 2024", return: "+12.3%", positive: true },
                  { month: "Feb 2024", return: "+8.7%", positive: true },
                  { month: "Mar 2024", return: "-2.1%", positive: false },
                  { month: "Apr 2024", return: "+15.2%", positive: true },
                  { month: "May 2024", return: "+9.8%", positive: true },
                  { month: "Jun 2024", return: "+6.4%", positive: true },
                ].map((data, index) => (
                  <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-700">{data.month}</p>
                    <p className={`text-lg font-bold ${data.positive ? "text-green-600" : "text-red-600"}`}>
                      {data.return}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* API Integration Guide */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-white dark:text-white">API Integration Process</h2>
          <div className="bg-gray-800 dark:bg-gray-800 rounded-lg shadow-lg p-8 border-gray-700 dark:border-gray-700">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-white dark:text-white">Step-by-Step Setup</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-white dark:text-white">Create Exchange Account</h4>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        Register with supported exchange and complete verification
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-white dark:text-white">Generate API Keys</h4>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        Create trading-only API keys with proper permissions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-white dark:text-white">Configure Security</h4>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        Set IP whitelisting and enable 2FA protection
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-bold text-sm">4</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-white dark:text-white">Submit to VP Team</h4>
                      <p className="text-gray-300 dark:text-gray-300 text-sm">
                        Securely share credentials through encrypted portal
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-white dark:text-white">Required Permissions</h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-white dark:text-white">Spot Trading</span>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-white dark:text-white">Futures Trading</span>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-white dark:text-white">Read Account Info</span>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-white dark:text-white">Read Trading History</span>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <hr className="my-3" />
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-red-600">Withdraw Funds</span>
                      <span className="text-red-500 font-bold">✗</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-red-600">Deposit Funds</span>
                      <span className="text-red-500 font-bold">✗</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supported Exchanges */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-center mb-8 text-white dark:text-white">Supported Exchanges</h2>
          <div className="bg-gray-800 dark:bg-gray-800 rounded-lg shadow-lg p-8 border-gray-700 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-gray-600">B</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white dark:text-white">Binance</h3>
                <p className="text-gray-300 dark:text-gray-300">
                  World's largest cryptocurrency exchange with advanced API features
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-gray-600">KC</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white dark:text-white">KuCoin</h3>
                <p className="text-gray-300 dark:text-gray-300">
                  Global cryptocurrency exchange with comprehensive trading features
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-gray-600">OKX</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white dark:text-white">OKX</h3>
                <p className="text-gray-300 dark:text-gray-300">
                  Leading crypto exchange with advanced trading tools and API capabilities
                </p>
              </div>
            </div>
            <div className="text-center mt-8">
              <p className="text-gray-300 dark:text-gray-300 mb-4">
                More exchanges coming soon. Contact us for custom integrations.
              </p>
              <Button variant="outline" asChild>
                <Link href="/customer-service">Request Exchange Integration</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Risk Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Risk Disclosure</h3>
              <p className="text-yellow-700 mb-4">
                Cryptocurrency trading involves substantial risk of loss and is not suitable for all investors. While
                our professional trading strategies aim to generate profits, past performance does not guarantee future
                results. Market volatility can result in significant losses.
              </p>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• You maintain full control and ownership of your funds at all times</li>
                <li>• VP Investments cannot withdraw or deposit funds from your account</li>
                <li>• Trading involves risk and you may lose some or all of your investment</li>
                <li>• Performance fees are only charged on realized profits</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Amplify Your Trading Performance?</h2>
          <p className="text-xl text-purple-100 mb-6">
            Join professional traders who trust VP Crypto Control to manage their cryptocurrency trading while keeping
            full control of their funds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                Start Trading Now
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-purple-600"
              asChild
            >
              <Link href="/customer-service">Schedule Consultation</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">VP</span>
                </div>
                <span className="font-bold text-xl">VP Investments</span>
              </div>
              <p className="text-gray-400 mb-4">
                Professional cryptocurrency trading and investment solutions with institutional-grade security
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="https://cryptosignals.ro/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Crypto Signals
                  </a>
                </li>
                <li>
                  <Link href="/vp-vault" className="hover:text-white">
                    VP Vault
                  </Link>
                </li>
                <li>
                  <Link href="/vp-crypto-control" className="hover:text-white">
                    VP Crypto Control
                  </Link>
                </li>
                <li>
                  <Link href="/market-analysis" className="hover:text-white">
                    Market Analysis
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Tools</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/portfolio-calculator" className="hover:text-white">
                    Portfolio Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/risk-assessment" className="hover:text-white">
                    Risk Assessment
                  </Link>
                </li>
                <li>
                  <Link href="/dca-planner" className="hover:text-white">
                    DCA Planner
                  </Link>
                </li>
                <li>
                  <Link href="/crypto-rankings" className="hover:text-white">
                    Crypto Rankings
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/customer-service" className="hover:text-white">
                    Customer Service
                  </Link>
                </li>
                <li>
                  <Link href="/planning-advice" className="hover:text-white">
                    Planning Advice
                  </Link>
                </li>
                <li>
                  <a href="mailto:support@vpinvestments.com" className="hover:text-white">
                    Email Support
                  </a>
                </li>
                <li>
                  <a href="tel:+1-800-VP-INVEST" className="hover:text-white">
                    Phone Support
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 VP Investments. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
