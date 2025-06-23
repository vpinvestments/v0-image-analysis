import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import {
  Search,
  Globe,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Scale,
  Building2,
  FileText,
  Calendar,
  Filter,
  ExternalLink,
  MapPin,
  Gavel,
  Shield,
  DollarSign,
  Zap,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

const regulatoryStatus = {
  legal: { icon: <CheckCircle className="h-4 w-4" />, color: "text-green-600 bg-green-50", label: "Legal" },
  restricted: {
    icon: <AlertTriangle className="h-4 w-4" />,
    color: "text-yellow-600 bg-yellow-50",
    label: "Restricted",
  },
  banned: { icon: <XCircle className="h-4 w-4" />, color: "text-red-600 bg-red-50", label: "Banned" },
  pending: { icon: <Clock className="h-4 w-4" />, color: "text-blue-600 bg-blue-50", label: "Pending" },
}

const countries = [
  {
    name: "United States",
    flag: "🇺🇸",
    region: "North America",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-15",
    summary: "Comprehensive regulatory framework with SEC oversight",
    keyRegulations: ["Securities Act", "Commodity Exchange Act", "Bank Secrecy Act"],
    href: "/regulatory-tracker/united-states",
  },
  {
    name: "European Union",
    flag: "🇪🇺",
    region: "Europe",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-10",
    summary: "MiCA regulation provides unified framework across EU",
    keyRegulations: ["MiCA", "5AMLD", "GDPR"],
    href: "/regulatory-tracker/european-union",
  },
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    region: "Europe",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-12",
    summary: "FCA regulation with comprehensive crypto asset framework",
    keyRegulations: ["Financial Services Act", "MLR 2017", "FSMA"],
    href: "/regulatory-tracker/united-kingdom",
  },
  {
    name: "Japan",
    flag: "🇯🇵",
    region: "Asia",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-08",
    summary: "Pioneer in crypto regulation with clear legal framework",
    keyRegulations: ["Payment Services Act", "Financial Instruments Act"],
    href: "/regulatory-tracker/japan",
  },
  {
    name: "Singapore",
    flag: "🇸🇬",
    region: "Asia",
    trading: "legal",
    mining: "restricted",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-14",
    summary: "Progressive crypto hub with clear regulatory guidelines",
    keyRegulations: ["Payment Services Act", "Securities Act"],
    href: "/regulatory-tracker/singapore",
  },
  {
    name: "China",
    flag: "🇨🇳",
    region: "Asia",
    trading: "banned",
    mining: "banned",
    taxation: "banned",
    cbdc: "legal",
    lastUpdate: "2024-12-01",
    summary: "Complete ban on crypto activities, developing digital yuan",
    keyRegulations: ["PBC Notice", "NDRC Mining Ban"],
    href: "/regulatory-tracker/china",
  },
  {
    name: "Canada",
    flag: "🇨🇦",
    region: "North America",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-11",
    summary: "Provincial and federal oversight with clear tax guidelines",
    keyRegulations: ["Securities Act", "PCMLTFA", "Income Tax Act"],
    href: "/regulatory-tracker/canada",
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    region: "Oceania",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-09",
    summary: "ASIC oversight with comprehensive AML/CTF requirements",
    keyRegulations: ["Corporations Act", "AML/CTF Act"],
    href: "/regulatory-tracker/australia",
  },
  {
    name: "Switzerland",
    flag: "🇨🇭",
    region: "Europe",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-13",
    summary: "Crypto-friendly with clear DLT Act framework",
    keyRegulations: ["DLT Act", "FINMA Guidelines", "Banking Act"],
    href: "/regulatory-tracker/switzerland",
  },
  {
    name: "India",
    flag: "🇮🇳",
    region: "Asia",
    trading: "legal",
    mining: "restricted",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-07",
    summary: "30% crypto tax with regulatory framework development",
    keyRegulations: ["Finance Act 2022", "PMLA", "IT Act"],
    href: "/regulatory-tracker/india",
  },
  {
    name: "Brazil",
    flag: "🇧🇷",
    region: "South America",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-06",
    summary: "New crypto law with BCB oversight framework",
    keyRegulations: ["Law 14.478/2022", "BCB Regulation"],
    href: "/regulatory-tracker/brazil",
  },
  {
    name: "South Korea",
    flag: "🇰🇷",
    region: "Asia",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-05",
    summary: "Strict KYC requirements with exchange licensing",
    keyRegulations: ["Digital Asset Act", "FATF Guidelines"],
    href: "/regulatory-tracker/south-korea",
  },
]

const recentUpdates = [
  {
    date: "2024-12-15",
    country: "United States",
    title: "SEC Approves Additional Bitcoin ETF Applications",
    type: "Approval",
    impact: "Positive",
    description:
      "Securities and Exchange Commission approves three more Bitcoin ETF applications from major asset managers.",
  },
  {
    date: "2024-12-14",
    country: "Singapore",
    title: "MAS Updates Digital Payment Token Guidelines",
    type: "Update",
    impact: "Neutral",
    description: "Monetary Authority of Singapore releases updated guidelines for digital payment token services.",
  },
  {
    date: "2024-12-13",
    country: "Switzerland",
    title: "FINMA Clarifies DeFi Regulation Framework",
    type: "Clarification",
    impact: "Positive",
    description: "Swiss Financial Market Supervisory Authority provides clarity on DeFi protocol regulation.",
  },
  {
    date: "2024-12-12",
    country: "United Kingdom",
    title: "FCA Extends Crypto Asset Consultation Period",
    type: "Extension",
    impact: "Neutral",
    description: "Financial Conduct Authority extends consultation period for crypto asset regulatory framework.",
  },
  {
    date: "2024-12-11",
    country: "Canada",
    title: "OSC Approves First Ethereum ETF",
    type: "Approval",
    impact: "Positive",
    description: "Ontario Securities Commission approves the first Ethereum exchange-traded fund in Canada.",
  },
]

const regulatoryCategories = [
  {
    name: "Trading & Exchanges",
    icon: <TrendingUp className="h-5 w-5" />,
    description: "Regulations governing cryptocurrency trading platforms and exchanges",
    count: 45,
  },
  {
    name: "Mining Operations",
    icon: <Zap className="h-5 w-5" />,
    description: "Rules and restrictions on cryptocurrency mining activities",
    count: 32,
  },
  {
    name: "Taxation",
    icon: <DollarSign className="h-5 w-5" />,
    description: "Tax treatment and reporting requirements for crypto assets",
    count: 38,
  },
  {
    name: "AML/KYC",
    icon: <Shield className="h-5 w-5" />,
    description: "Anti-money laundering and know-your-customer requirements",
    count: 41,
  },
  {
    name: "Securities Law",
    icon: <Scale className="h-5 w-5" />,
    description: "Classification and regulation of crypto assets as securities",
    count: 29,
  },
  {
    name: "CBDC Development",
    icon: <Building2 className="h-5 w-5" />,
    description: "Central bank digital currency initiatives and regulations",
    count: 23,
  },
]

export default function RegulatoryTracker() {
  const getStatusBadge = (status: keyof typeof regulatoryStatus) => {
    const statusInfo = regulatoryStatus[status]
    return (
      <Badge className={`${statusInfo.color} border-0`}>
        {statusInfo.icon}
        <span className="ml-1">{statusInfo.label}</span>
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-20">
        <FluidContainer>
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
                <Scale className="h-12 w-12" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-6">Crypto Regulatory Tracker</h1>
            <p className="text-xl mb-8 text-blue-100">
              Stay informed about cryptocurrency regulations worldwide with real-time updates and comprehensive analysis
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Globe className="h-4 w-4 mr-1" />
                50+ Countries
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <FileText className="h-4 w-4 mr-1" />
                200+ Regulations
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Calendar className="h-4 w-4 mr-1" />
                Daily Updates
              </Badge>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b">
        <FluidContainer>
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input placeholder="Search countries or regulations..." className="pl-10" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter by Region
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Recent Updates
              </Button>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <FluidContainer>
          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="countries">Countries</TabsTrigger>
              <TabsTrigger value="updates">Recent Updates</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              {/* Global Statistics */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Legal Jurisdictions</p>
                        <p className="text-2xl font-bold text-green-600">42</p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Restricted</p>
                        <p className="text-2xl font-bold text-yellow-600">8</p>
                      </div>
                      <AlertTriangle className="h-8 w-8 text-yellow-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Banned</p>
                        <p className="text-2xl font-bold text-red-600">3</p>
                      </div>
                      <XCircle className="h-8 w-8 text-red-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Pending</p>
                        <p className="text-2xl font-bold text-blue-600">12</p>
                      </div>
                      <Clock className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Regulatory Categories */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Regulatory Categories</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regulatoryCategories.map((category, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">{category.icon}</div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-2">{category.name}</h4>
                            <p className="text-sm text-gray-600 mb-3">{category.description}</p>
                            <Badge variant="secondary">{category.count} regulations</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="countries" className="space-y-6">
              <div className="grid gap-6">
                {countries.map((country, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{country.flag}</span>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{country.name}</h3>
                            <p className="text-sm text-gray-600 flex items-center">
                              <MapPin className="h-3 w-3 mr-1" />
                              {country.region}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">Last Updated</p>
                          <p className="text-sm font-medium">{country.lastUpdate}</p>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-4">{country.summary}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-1">Trading</p>
                          {getStatusBadge(country.trading as keyof typeof regulatoryStatus)}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-1">Mining</p>
                          {getStatusBadge(country.mining as keyof typeof regulatoryStatus)}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-1">Taxation</p>
                          {getStatusBadge(country.taxation as keyof typeof regulatoryStatus)}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-1">CBDC</p>
                          {getStatusBadge(country.cbdc as keyof typeof regulatoryStatus)}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {country.keyRegulations.slice(0, 3).map((regulation, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {regulation}
                            </Badge>
                          ))}
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={country.href}>
                            View Details
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="updates" className="space-y-6">
              <div className="space-y-4">
                {recentUpdates.map((update, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-2 rounded-lg ${
                              update.impact === "Positive"
                                ? "bg-green-100 text-green-600"
                                : update.impact === "Negative"
                                  ? "bg-red-100 text-red-600"
                                  : "bg-blue-100 text-blue-600"
                            }`}
                          >
                            <Gavel className="h-4 w-4" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{update.title}</h3>
                            <p className="text-sm text-gray-600">{update.country}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="mb-1">
                            {update.type}
                          </Badge>
                          <p className="text-xs text-gray-500">{update.date}</p>
                        </div>
                      </div>
                      <p className="text-gray-700">{update.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="categories" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regulatoryCategories.map((category, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow h-full">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">{category.icon}</div>
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <CardDescription className="mb-4 flex-1">{category.description}</CardDescription>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary">{category.count} regulations</Badge>
                        <Button variant="outline" size="sm">
                          Explore
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </FluidContainer>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <FluidContainer>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Stay Ahead of Regulatory Changes</h2>
            <p className="text-xl mb-8 text-blue-100">
              Get notified about important regulatory updates that could impact your crypto activities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Subscribe to Updates
                <Calendar className="h-5 w-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600"
              >
                Download Report
                <FileText className="h-5 w-5 ml-2" />
              </Button>
            </div>
          </div>
        </FluidContainer>
      </section>
    </div>
  )
}
