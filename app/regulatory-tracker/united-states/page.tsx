"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Link from "next/link"
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Scale,
  ExternalLink,
  Gavel,
  Building2,
  FileText,
  Shield,
  BookOpen,
  Download,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

const regulatoryBodies = [
  {
    name: "Securities and Exchange Commission (SEC)",
    acronym: "SEC",
    role: "Securities regulation and enforcement",
    jurisdiction: "Federal",
    website: "https://www.sec.gov",
    chairman: "Gary Gensler",
    established: "1934",
    budget: "$2.1B (FY2024)",
    staff: "4,600+",
    keyActions: [
      "Bitcoin ETF approvals (11 approved as of Dec 2024)",
      "Enforcement actions against unregistered securities",
      "Guidance on digital asset custody",
      "Regulation of crypto investment advisers",
      "Oversight of crypto-related public companies",
    ],
    recentActions: [
      {
        date: "2024-12-15",
        action: "Approved 3 additional Bitcoin ETFs",
        impact: "Positive",
      },
      {
        date: "2024-11-28",
        action: "Enforcement action against unregistered token offering",
        impact: "Neutral",
      },
    ],
  },
  {
    name: "Commodity Futures Trading Commission (CFTC)",
    acronym: "CFTC",
    role: "Derivatives and commodities oversight",
    jurisdiction: "Federal",
    website: "https://www.cftc.gov",
    chairman: "Rostin Behnam",
    established: "1974",
    budget: "$365M (FY2024)",
    staff: "700+",
    keyActions: [
      "Bitcoin and Ethereum commodity classification",
      "Derivatives regulation and oversight",
      "Enforcement of anti-manipulation rules",
      "Registration of swap dealers",
      "Oversight of prediction markets",
    ],
    recentActions: [
      {
        date: "2024-12-10",
        action: "Issued comprehensive DeFi guidance",
        impact: "Positive",
      },
      {
        date: "2024-11-20",
        action: "Approved Bitcoin futures ETF",
        impact: "Positive",
      },
    ],
  },
  {
    name: "Financial Crimes Enforcement Network (FinCEN)",
    acronym: "FinCEN",
    role: "AML/BSA compliance and reporting",
    jurisdiction: "Federal",
    website: "https://www.fincen.gov",
    director: "Andrea Gacki",
    established: "1990",
    budget: "$185M (FY2024)",
    staff: "350+",
    keyActions: [
      "Money Services Business (MSB) registration requirements",
      "Suspicious Activity Report (SAR) filing",
      "Customer Due Diligence (CDD) rules",
      "Travel Rule implementation",
      "Beneficial ownership requirements",
    ],
    recentActions: [
      {
        date: "2024-12-01",
        action: "Updated SAR filing guidance for DeFi",
        impact: "Neutral",
      },
      {
        date: "2024-10-15",
        action: "Enforcement action against non-compliant exchange",
        impact: "Neutral",
      },
    ],
  },
  {
    name: "Internal Revenue Service (IRS)",
    acronym: "IRS",
    role: "Tax policy and enforcement",
    jurisdiction: "Federal",
    website: "https://www.irs.gov",
    commissioner: "Daniel Werfel",
    established: "1862",
    budget: "$14.1B (FY2024)",
    staff: "78,000+",
    keyActions: [
      "Crypto tax guidance and regulations",
      "Form 1099 reporting requirements",
      "Tax treatment of staking rewards",
      "Like-kind exchange restrictions",
      "Enforcement and compliance initiatives",
    ],
    recentActions: [
      {
        date: "2024-11-28",
        action: "Updated crypto tax reporting guidelines",
        impact: "Neutral",
      },
      {
        date: "2024-10-30",
        action: "Clarified staking reward taxation",
        impact: "Positive",
      },
    ],
  },
  {
    name: "Office of the Comptroller of the Currency (OCC)",
    acronym: "OCC",
    role: "National bank supervision and regulation",
    jurisdiction: "Federal",
    website: "https://www.occ.gov",
    comptroller: "Michael Hsu",
    established: "1863",
    budget: "$1.2B (FY2024)",
    staff: "3,800+",
    keyActions: [
      "Bank crypto custody guidance",
      "Stablecoin regulatory framework",
      "Crypto banking partnerships oversight",
      "Risk management guidance",
      "Innovation office initiatives",
    ],
    recentActions: [
      {
        date: "2024-11-15",
        action: "Updated crypto custody guidance for banks",
        impact: "Positive",
      },
      {
        date: "2024-09-20",
        action: "Issued stablecoin risk management guidance",
        impact: "Neutral",
      },
    ],
  },
]

const keyLegislation = [
  {
    name: "Securities Act of 1933",
    status: "Active",
    impact: "High",
    description:
      "Governs the registration and sale of securities, including potential crypto securities. Requires disclosure of material information to investors.",
    lastUpdate: "2024-12-01",
    keyProvisions: [
      "Registration requirements for securities offerings",
      "Disclosure obligations for issuers",
      "Exemptions for private placements",
      "Anti-fraud provisions",
    ],
    cryptoRelevance: "Determines whether crypto tokens are securities requiring SEC registration",
  },
  {
    name: "Securities Exchange Act of 1934",
    status: "Active",
    impact: "High",
    description:
      "Regulates secondary trading of securities and establishes ongoing reporting requirements for public companies.",
    lastUpdate: "2024-11-20",
    keyProvisions: [
      "Exchange registration and regulation",
      "Market maker oversight",
      "Insider trading prohibitions",
      "Proxy solicitation rules",
    ],
    cryptoRelevance: "Governs crypto exchanges trading securities and public company crypto disclosures",
  },
  {
    name: "Commodity Exchange Act",
    status: "Active",
    impact: "High",
    description: "Regulates commodity futures and derivatives trading, including Bitcoin and Ethereum derivatives.",
    lastUpdate: "2024-11-15",
    keyProvisions: [
      "Commodity classification framework",
      "Derivatives exchange regulation",
      "Anti-manipulation provisions",
      "Position limits and reporting",
    ],
    cryptoRelevance: "Bitcoin and Ethereum classified as commodities under CFTC jurisdiction",
  },
  {
    name: "Bank Secrecy Act (BSA)",
    status: "Active",
    impact: "High",
    description: "Anti-money laundering requirements for financial institutions, including crypto businesses.",
    lastUpdate: "2024-10-30",
    keyProvisions: [
      "Customer identification programs",
      "Suspicious activity reporting",
      "Record keeping requirements",
      "Due diligence procedures",
    ],
    cryptoRelevance: "Crypto exchanges and services must comply with AML/KYC requirements",
  },
  {
    name: "Infrastructure Investment and Jobs Act",
    status: "Active",
    impact: "Medium",
    description: "Expanded crypto tax reporting requirements for brokers and digital asset transactions.",
    lastUpdate: "2024-09-20",
    keyProvisions: [
      "Broker definition expansion",
      "Form 1099 reporting requirements",
      "Digital asset transaction reporting",
      "Effective date: 2024",
    ],
    cryptoRelevance: "Requires crypto brokers to report customer transactions to IRS",
  },
  {
    name: "Gramm-Leach-Bliley Act",
    status: "Active",
    impact: "Medium",
    description: "Financial privacy and data protection requirements for financial institutions.",
    lastUpdate: "2024-08-15",
    keyProvisions: [
      "Privacy notice requirements",
      "Safeguards rule compliance",
      "Information sharing restrictions",
      "Consumer opt-out rights",
    ],
    cryptoRelevance: "Crypto financial services must protect customer financial information",
  },
]

const stateRegulations = [
  {
    state: "New York",
    framework: "BitLicense",
    status: "Comprehensive",
    description: "Most stringent crypto regulatory framework in the US",
    requirements: [
      "BitLicense for crypto businesses",
      "Compliance officer",
      "Cybersecurity program",
      "Consumer protection",
    ],
    licensedEntities: 35,
  },
  {
    state: "Wyoming",
    framework: "Crypto-Friendly Laws",
    status: "Progressive",
    description: "Most crypto-friendly state with comprehensive digital asset laws",
    requirements: [
      "Special Purpose Depository Institution (SPDI)",
      "Digital asset custody banks",
      "DAO recognition",
      "Utility token exemptions",
    ],
    licensedEntities: 12,
  },
  {
    state: "Texas",
    framework: "Money Transmitter License",
    status: "Moderate",
    description: "Traditional money transmitter framework applied to crypto",
    requirements: ["Money transmitter license", "Surety bond", "Background checks", "Financial reporting"],
    licensedEntities: 28,
  },
  {
    state: "California",
    framework: "Money Transmitter License",
    status: "Moderate",
    description: "Comprehensive oversight through Department of Financial Protection and Innovation",
    requirements: [
      "Money transmitter license",
      "Net worth requirements",
      "Permissible investments",
      "Consumer protection fund",
    ],
    licensedEntities: 45,
  },
  {
    state: "Florida",
    framework: "Money Services Business",
    status: "Business-Friendly",
    description: "Streamlined licensing process with crypto-specific guidance",
    requirements: ["Money services business license", "Surety bond", "Qualified individual", "Anti-fraud measures"],
    licensedEntities: 22,
  },
]

const recentDevelopments = [
  {
    date: "2024-12-15",
    title: "SEC Approves Additional Bitcoin ETF Applications from BlackRock and Fidelity",
    type: "Approval",
    impact: "Positive",
    description:
      "The SEC approved three additional Bitcoin ETF applications from major asset managers, bringing the total number of approved Bitcoin ETFs to 11. This represents a significant milestone for institutional crypto adoption and provides more investment options for retail investors.",
    source: "SEC Press Release 2024-142",
    agency: "SEC",
    details: {
      applicants: ["BlackRock iShares", "Fidelity Wise Origin", "VanEck"],
      totalAUM: "$45.2B across all Bitcoin ETFs",
      tradingVolume: "$2.1B daily average",
      feeRange: "0.20% - 0.95% expense ratios",
    },
  },
  {
    date: "2024-12-10",
    title: "CFTC Issues Comprehensive Guidance on DeFi Protocol Regulation",
    type: "Guidance",
    impact: "Positive",
    description:
      "The CFTC released comprehensive guidance on how existing commodity laws apply to decentralized finance protocols, automated market makers, and governance tokens. The guidance provides clarity for DeFi developers and users.",
    source: "CFTC Advisory 24-05",
    agency: "CFTC",
    details: {
      scope: ["AMM protocols", "Governance tokens", "Yield farming", "Liquidity mining"],
      keyPoints: ["Smart contract oversight", "DAO governance", "Risk disclosures", "Anti-manipulation rules"],
      effectiveDate: "2025-01-01",
      publicComment: "60-day comment period",
    },
  },
  {
    date: "2024-12-05",
    title: "Treasury Proposes Enhanced Sanctions on Crypto Mixing Services",
    type: "Proposal",
    impact: "Negative",
    description:
      "The Treasury Department proposed new sanctions targeting cryptocurrency mixing services and privacy coins used for money laundering activities. The proposal includes enhanced reporting requirements for financial institutions.",
    source: "Treasury OFAC Notice",
    agency: "Treasury/OFAC",
    details: {
      targetedServices: ["Tornado Cash", "Privacy coins", "Mixing protocols"],
      requirements: ["Enhanced due diligence", "Transaction monitoring", "Suspicious activity reporting"],
      penalties: "Up to $1M civil penalties",
      implementation: "90-day compliance period",
    },
  },
  {
    date: "2024-11-28",
    title: "IRS Updates Cryptocurrency Tax Reporting Guidelines for 2024",
    type: "Update",
    impact: "Neutral",
    description:
      "The IRS released updated guidelines for cryptocurrency tax reporting, clarifying treatment of staking rewards, DeFi transactions, and NFT sales. New Form 1099-DA requirements take effect for 2024 tax year.",
    source: "IRS Notice 2024-35",
    agency: "IRS",
    details: {
      newForms: ["Form 1099-DA", "Updated Schedule D", "Form 8949 modifications"],
      clarifications: ["Staking rewards as income", "DeFi yield taxation", "NFT capital gains treatment"],
      thresholds: ["$600 reporting threshold", "$10,000 cash transaction reporting"],
      effectiveDate: "Tax Year 2024",
    },
  },
]

const complianceRequirements = [
  {
    category: "Cryptocurrency Exchanges",
    description: "Requirements for platforms facilitating crypto trading",
    requirements: [
      {
        requirement: "Money Services Business (MSB) Registration",
        agency: "FinCEN",
        details: "Register within 180 days of commencing operations",
        penalty: "Up to $5,000 per day for non-compliance",
      },
      {
        requirement: "State Money Transmitter Licenses",
        agency: "State Regulators",
        details: "Required in most states, varies by jurisdiction",
        penalty: "Cease and desist orders, criminal charges",
      },
      {
        requirement: "Anti-Money Laundering (AML) Program",
        agency: "FinCEN",
        details: "Written policies, compliance officer, training, audits",
        penalty: "Civil penalties up to $1M per violation",
      },
      {
        requirement: "Know Your Customer (KYC) Procedures",
        agency: "FinCEN",
        details: "Customer identification, verification, monitoring",
        penalty: "Civil and criminal penalties",
      },
      {
        requirement: "Suspicious Activity Reporting (SAR)",
        agency: "FinCEN",
        details: "File SARs within 30 days of detection",
        penalty: "$25,000 - $100,000 per violation",
      },
    ],
  },
  {
    category: "Crypto Investment Products",
    description: "Requirements for investment funds and products involving crypto",
    requirements: [
      {
        requirement: "SEC Registration (if securities)",
        agency: "SEC",
        details: "Register investment company or rely on exemption",
        penalty: "Cease and desist, disgorgement, penalties",
      },
      {
        requirement: "Investment Company Act Compliance",
        agency: "SEC",
        details: "Custody, valuation, board oversight requirements",
        penalty: "Civil penalties, injunctive relief",
      },
      {
        requirement: "Custody Rule Compliance",
        agency: "SEC",
        details: "Qualified custodian, segregation, verification",
        penalty: "Censure, suspension, monetary penalties",
      },
      {
        requirement: "Investor Protection Measures",
        agency: "SEC/CFTC",
        details: "Disclosure, suitability, risk management",
        penalty: "Restitution, penalties, license revocation",
      },
    ],
  },
  {
    category: "Tax Compliance",
    description: "Tax reporting and compliance obligations for crypto activities",
    requirements: [
      {
        requirement: "Form 1099 Reporting (Brokers)",
        agency: "IRS",
        details: "Report customer transactions over $600",
        penalty: "$50 - $280 per missing/incorrect form",
      },
      {
        requirement: "Capital Gains/Loss Reporting",
        agency: "IRS",
        details: "Report all crypto dispositions on tax returns",
        penalty: "Accuracy-related penalties, interest charges",
      },
      {
        requirement: "Business Income Reporting",
        agency: "IRS",
        details: "Report crypto received for goods/services",
        penalty: "Failure to file penalties, criminal charges",
      },
      {
        requirement: "Foreign Account Reporting (FBAR)",
        agency: "FinCEN",
        details: "Report foreign crypto accounts over $10,000",
        penalty: "Up to $12,921 per account per year",
      },
    ],
  },
]

export default function UnitedStatesRegulatory() {
  const [selectedBody, setSelectedBody] = useState<(typeof regulatoryBodies)[0] | null>(null)
  const [selectedLegislation, setSelectedLegislation] = useState<(typeof keyLegislation)[0] | null>(null)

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
                <p className="text-blue-100">Comprehensive federal regulatory framework with multi-agency oversight</p>
              </div>
            </div>

            {/* Status Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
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

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">8.5/10</div>
                <div className="text-sm text-blue-100">Regulatory Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold">11</div>
                <div className="text-sm text-blue-100">Bitcoin ETFs</div>
              </div>
              <div>
                <div className="text-2xl font-bold">50+</div>
                <div className="text-sm text-blue-100">State Frameworks</div>
              </div>
              <div>
                <div className="text-2xl font-bold">$45B+</div>
                <div className="text-sm text-blue-100">ETF Assets</div>
              </div>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <FluidContainer>
          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="bodies">Agencies ({regulatoryBodies.length})</TabsTrigger>
              <TabsTrigger value="legislation">Laws ({keyLegislation.length})</TabsTrigger>
              <TabsTrigger value="states">States ({stateRegulations.length})</TabsTrigger>
              <TabsTrigger value="compliance">Compliance</TabsTrigger>
              <TabsTrigger value="updates">Updates ({recentDevelopments.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Regulatory Framework</CardTitle>
                    <CardDescription>Multi-agency approach to crypto regulation</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-700">
                      The United States employs a comprehensive multi-agency regulatory framework for cryptocurrencies,
                      with different aspects of the crypto ecosystem overseen by various federal and state regulators.
                      This approach provides thorough oversight while allowing for specialized expertise in different
                      areas.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Regulatory Clarity</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={85} className="w-20" />
                          <span className="text-sm text-gray-600">85%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Market Access</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={90} className="w-20" />
                          <span className="text-sm text-gray-600">90%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Innovation Support</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={75} className="w-20" />
                          <span className="text-sm text-gray-600">75%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Consumer Protection</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={88} className="w-20" />
                          <span className="text-sm text-gray-600">88%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Market Statistics</CardTitle>
                    <CardDescription>US crypto market overview</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">46M+</div>
                        <div className="text-sm text-gray-600">Crypto Users</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">$2.3T</div>
                        <div className="text-sm text-gray-600">Market Cap</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">200+</div>
                        <div className="text-sm text-gray-600">Licensed Exchanges</div>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">35%</div>
                        <div className="text-sm text-gray-600">Global Hash Rate</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Milestones */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Regulatory Milestones</CardTitle>
                  <CardDescription>Key developments in US crypto regulation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-green-800">Bitcoin ETF Approvals</h4>
                        <p className="text-sm text-green-700">SEC approved 11 Bitcoin ETFs with over $45B in assets</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                      <FileText className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-blue-800">DeFi Guidance</h4>
                        <p className="text-sm text-blue-700">CFTC issued comprehensive DeFi regulatory guidance</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg">
                      <Scale className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-purple-800">Tax Clarity</h4>
                        <p className="text-sm text-purple-700">IRS updated crypto tax reporting guidelines for 2024</p>
                      </div>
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
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                              <Building2 className="h-5 w-5" />
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900">{body.name}</h3>
                              <p className="text-sm text-gray-600">{body.role}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                            <div>
                              <span className="font-medium text-gray-500">Leader:</span>
                              <p>{body.chairman || body.director || body.comptroller || body.commissioner}</p>
                            </div>
                            <div>
                              <span className="font-medium text-gray-500">Established:</span>
                              <p>{body.established}</p>
                            </div>
                            <div>
                              <span className="font-medium text-gray-500">Budget:</span>
                              <p>{body.budget}</p>
                            </div>
                            <div>
                              <span className="font-medium text-gray-500">Staff:</span>
                              <p>{body.staff}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <FileText className="h-3 w-3 mr-1" />
                                Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>
                                  {body.name} ({body.acronym})
                                </DialogTitle>
                                <DialogDescription>{body.role}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-semibold mb-2">Key Crypto Actions</h4>
                                  <ul className="space-y-1 text-sm">
                                    {body.keyActions.map((action, idx) => (
                                      <li key={idx} className="flex items-start">
                                        <CheckCircle className="h-3 w-3 text-green-600 mr-2 mt-1 flex-shrink-0" />
                                        {action}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2">Recent Actions</h4>
                                  <div className="space-y-2">
                                    {body.recentActions.map((action, idx) => (
                                      <div
                                        key={idx}
                                        className="flex items-start justify-between p-2 bg-gray-50 rounded"
                                      >
                                        <div>
                                          <p className="text-sm font-medium">{action.action}</p>
                                          <p className="text-xs text-gray-500">{action.date}</p>
                                        </div>
                                        <Badge
                                          className={`${
                                            action.impact === "Positive"
                                              ? "bg-green-100 text-green-800"
                                              : action.impact === "Negative"
                                                ? "bg-red-100 text-red-800"
                                                : "bg-blue-100 text-blue-800"
                                          }`}
                                        >
                                          {action.impact}
                                        </Badge>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="outline" size="sm" asChild>
                            <a href={body.website} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-3 w-3 mr-1" />
                              Website
                            </a>
                          </Button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {body.keyActions.slice(0, 3).map((action, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {action.split(" ").slice(0, 3).join(" ")}...
                          </Badge>
                        ))}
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
                          <p className="text-sm text-blue-600 mb-3">{law.cryptoRelevance}</p>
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

                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Key Provisions</h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {law.keyProvisions.map((provision, idx) => (
                            <div key={idx} className="flex items-start">
                              <Scale className="h-3 w-3 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{provision}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-green-700 border-green-300">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {law.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <BookOpen className="h-3 w-3 mr-1" />
                          Read Full Text
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="states" className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">State-Level Regulation</h3>
                <p className="text-gray-600">
                  While federal agencies provide overarching regulation, individual states have developed their own
                  frameworks for cryptocurrency businesses, ranging from highly restrictive to very crypto-friendly.
                </p>
              </div>

              <div className="grid gap-6">
                {stateRegulations.map((state, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{state.state}</h3>
                          <p className="text-sm text-gray-600 mb-2">{state.framework}</p>
                          <Badge
                            className={`${
                              state.status === "Comprehensive"
                                ? "bg-blue-100 text-blue-800"
                                : state.status === "Progressive"
                                  ? "bg-green-100 text-green-800"
                                  : state.status === "Business-Friendly"
                                    ? "bg-purple-100 text-purple-800"
                                    : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {state.status}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">{state.licensedEntities}</div>
                          <div className="text-xs text-gray-500">Licensed Entities</div>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-4">{state.description}</p>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Key Requirements</h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {state.requirements.map((req, idx) => (
                            <div key={idx} className="flex items-start">
                              <CheckCircle className="h-3 w-3 text-green-600 mr-2 mt-1 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{req}</span>
                            </div>
                          ))}
                        </div>
                      </div>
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
                        <Shield className="h-5 w-5 mr-2 text-blue-600" />
                        {category.category}
                      </CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {category.requirements.map((req, idx) => (
                          <div key={idx} className="border rounded-lg p-4">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-gray-900">{req.requirement}</h4>
                              <Badge variant="outline">{req.agency}</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{req.details}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-red-600 font-medium">Penalty: {req.penalty}</span>
                            </div>
                          </div>
                        ))}
                      </div>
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
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <span>{update.agency}</span>
                              <span>•</span>
                              <span>{update.source}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="mb-1">
                            {update.type}
                          </Badge>
                          <p className="text-xs text-gray-500">{update.date}</p>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-4">{update.description}</p>

                      {update.details && (
                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                          <h4 className="font-semibold text-gray-900 mb-2">Key Details</h4>
                          <div className="grid md:grid-cols-2 gap-4 text-sm">
                            {Object.entries(update.details).map(([key, value]) => (
                              <div key={key}>
                                <span className="font-medium text-gray-700 capitalize">
                                  {key.replace(/([A-Z])/g, " $1").trim()}:
                                </span>
                                <div className="text-gray-600">
                                  {Array.isArray(value) ? (
                                    <ul className="list-disc list-inside ml-2">
                                      {value.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <span className="ml-1">{value}</span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <Badge
                          className={`${
                            update.impact === "Positive"
                              ? "bg-green-100 text-green-800"
                              : update.impact === "Negative"
                                ? "bg-red-100 text-red-800"
                                : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {update.impact} Impact
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Download className="h-3 w-3 mr-1" />
                          Download Document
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
    </div>
  )
}
