import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { ArrowLeft, CheckCircle, AlertTriangle, Clock, Scale, ExternalLink, Gavel } from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

const regulatoryBodies = [
  {
    name: "Securities and Exchange Commission (SEC)",
    role: "Securities regulation and enforcement",
    jurisdiction: "Federal",
    website: "https://www.sec.gov",
    keyActions: ["Bitcoin ETF approvals", "Enforcement actions", "Guidance on digital assets"],
  },
  {
    name: "Commodity Futures Trading Commission (CFTC)",
    role: "Derivatives and commodities oversight",
    jurisdiction: "Federal",
    website: "https://www.cftc.gov",
    keyActions: ["Bitcoin/Ethereum commodity classification", "Derivatives regulation"],
  },
  {
    name: "Financial Crimes Enforcement Network (FinCEN)",
    role: "AML/BSA compliance and reporting",
    jurisdiction: "Federal",
    website: "https://www.fincen.gov",
    keyActions: ["MSB registration requirements", "Suspicious activity reporting"],
  },
  {
    name: "Internal Revenue Service (IRS)",
    role: "Tax policy and enforcement",
    jurisdiction: "Federal",
    website: "https://www.irs.gov",
    keyActions: ["Crypto tax guidance", "Form 1099 requirements", "Tax reporting rules"],
  },
]

const keyLegislation = [
  {
    name: "Securities Act of 1933",
    status: "Active",
    impact: "High",
    description: "Governs the registration and sale of securities, including potential crypto securities",
    lastUpdate: "2024-12-01",
  },
  {
    name: "Commodity Exchange Act",
    status: "Active",
    impact: "High",
    description: "Regulates commodity futures and derivatives, including Bitcoin and Ethereum",
    lastUpdate: "2024-11-15",
  },
  {
    name: "Bank Secrecy Act (BSA)",
    status: "Active",
    impact: "High",
    description: "Anti-money laundering requirements for crypto businesses",
    lastUpdate: "2024-10-30",
  },
  {
    name: "Infrastructure Investment and Jobs Act",
    status: "Active",
    impact: "Medium",
    description: "Expanded crypto tax reporting requirements for brokers",
    lastUpdate: "2024-09-20",
  },
]

const recentDevelopments = [
  {
    date: "2024-12-15",
    title: "SEC Approves Additional Bitcoin ETF Applications",
    type: "Approval",
    impact: "Positive",
    description:
      "The SEC approved three additional Bitcoin ETF applications from major asset managers, expanding investor access to Bitcoin exposure through traditional investment vehicles.",
    source: "SEC Press Release",
  },
  {
    date: "2024-12-10",
    title: "CFTC Issues Guidance on DeFi Protocols",
    type: "Guidance",
    impact: "Neutral",
    description:
      "The CFTC released comprehensive guidance on how existing commodity laws apply to decentralized finance protocols and automated market makers.",
    source: "CFTC Advisory",
  },
  {
    date: "2024-12-05",
    title: "Treasury Proposes New Crypto Mixer Sanctions",
    type: "Proposal",
    impact: "Negative",
    description:
      "The Treasury Department proposed new sanctions targeting cryptocurrency mixing services used for money laundering activities.",
    source: "Treasury Department",
  },
  {
    date: "2024-11-28",
    title: "IRS Updates Crypto Tax Reporting Guidelines",
    type: "Update",
    impact: "Neutral",
    description:
      "The IRS released updated guidelines for cryptocurrency tax reporting, clarifying treatment of staking rewards and DeFi transactions.",
    source: "IRS Notice 2024-35",
  },
]

const complianceRequirements = [
  {
    category: "Trading Platforms",
    requirements: [
      "MSB registration with FinCEN",
      "State money transmitter licenses",
      "AML/KYC compliance programs",
      "Suspicious activity reporting (SARs)",
      "Record keeping requirements",
    ],
  },
  {
    category: "Investment Products",
    requirements: [
      "SEC registration for securities",
      "Investment Company Act compliance",
      "Custody rule compliance",
      "Investor protection measures",
      "Disclosure requirements",
    ],
  },
  {
    category: "Tax Obligations",
    requirements: [
      "Form 1099 reporting for transactions >$600",
      "Capital gains/losses reporting",
      "Business income reporting",
      "Foreign account reporting (FBAR)",
      "Estimated tax payments",
    ],
  },
]

export default function UnitedStatesRegulatory() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <FluidContainer>
          <div className="max-w-4xl mx-auto">
            <Button variant="ghost" className="text-white hover:bg-white/10 mb-6" asChild>
              <Link href="/regulatory-tracker">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Regulatory Tracker
              </Link>
            </Button>
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-4xl">🇺🇸</span>
              <div>
                <h1 className="text-4xl font-bold">United States</h1>
                <p className="text-blue-100">Comprehensive regulatory framework with federal oversight</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                  <span className="font-semibold">Trading</span>
                </div>
                <p className="text-sm text-blue-100">Legal with oversight</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                  <span className="font-semibold">Mining</span>
                </div>
                <p className="text-sm text-blue-100">Legal activity</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                  <span className="font-semibold">Taxation</span>
                </div>
                <p className="text-sm text-blue-100">Clear guidelines</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="h-5 w-5 text-yellow-400 mr-2" />
                  <span className="font-semibold">CBDC</span>
                </div>
                <p className="text-sm text-blue-100">Under research</p>
              </div>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <FluidContainer>
          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="bodies">Regulatory Bodies</TabsTrigger>
              <TabsTrigger value="legislation">Key Legislation</TabsTrigger>
              <TabsTrigger value="compliance">Compliance</TabsTrigger>
              <TabsTrigger value="updates">Recent Updates</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Regulatory Overview</CardTitle>
                  <CardDescription>Current state of cryptocurrency regulation in the United States</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">
                    The United States has developed a comprehensive regulatory framework for cryptocurrencies, with
                    multiple federal agencies sharing oversight responsibilities. The regulatory approach focuses on
                    applying existing financial laws to digital assets while developing new guidance specific to the
                    crypto industry.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Key Characteristics</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                          Multi-agency regulatory approach
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                          Clear tax reporting requirements
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                          Bitcoin ETF approvals
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                          State-level money transmitter licensing
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Challenges</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-center">
                          <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                          Regulatory uncertainty for some tokens
                        </li>
                        <li className="flex items-center">
                          <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                          Complex compliance requirements
                        </li>
                        <li className="flex items-center">
                          <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                          Enforcement actions against non-compliant entities
                        </li>
                        <li className="flex items-center">
                          <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                          Evolving regulatory landscape
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bodies" className="space-y-6">
              <div className="grid gap-6">
                {regulatoryBodies.map((body, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{body.name}</h3>
                          <p className="text-gray-600 mb-2">{body.role}</p>
                          <Badge variant="outline">{body.jurisdiction}</Badge>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <a href={body.website} target="_blank" rel="noopener noreferrer">
                            Visit Website
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </a>
                        </Button>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Key Actions & Responsibilities</h4>
                        <div className="flex flex-wrap gap-2">
                          {body.keyActions.map((action, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {action}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="legislation" className="space-y-6">
              <div className="grid gap-6">
                {keyLegislation.map((law, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{law.name}</h3>
                          <p className="text-gray-600 mb-3">{law.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={`mb-2 ${
                              law.impact === "High"
                                ? "bg-red-100 text-red-800"
                                : law.impact === "Medium"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-green-100 text-green-800"
                            }`}
                          >
                            {law.impact} Impact
                          </Badge>
                          <p className="text-xs text-gray-500">Updated: {law.lastUpdate}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-green-700 border-green-300">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {law.status}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="compliance" className="space-y-6">
              <div className="grid gap-6">
                {complianceRequirements.map((category, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Scale className="h-5 w-5 mr-2 text-blue-600" />
                        {category.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {category.requirements.map((requirement, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{requirement}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="updates" className="space-y-6">
              <div className="space-y-4">
                {recentDevelopments.map((update, index) => (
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
                            <p className="text-sm text-gray-600">{update.source}</p>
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
          </Tabs>
        </FluidContainer>
      </section>
    </div>
  )
}
