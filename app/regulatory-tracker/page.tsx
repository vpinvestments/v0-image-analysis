"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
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
  Download,
  Bell,
  Mail,
  BookOpen,
  Users,
  BarChart3,
  Newspaper,
  ChevronRight,
  X,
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
    summary: "Comprehensive regulatory framework with SEC oversight and Bitcoin ETF approvals",
    keyRegulations: ["Securities Act", "Commodity Exchange Act", "Bank Secrecy Act", "Infrastructure Act"],
    href: "/regulatory-tracker/united-states",
    population: "331M",
    gdp: "$26.9T",
    cryptoAdoption: "High",
    regulatoryScore: 8.5,
    categories: ["Trading & Exchanges", "Securities Law", "AML/KYC", "Taxation"],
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
    summary: "MiCA regulation provides unified framework across 27 member states",
    keyRegulations: ["MiCA", "5AMLD", "6AMLD", "GDPR", "PSD2"],
    href: "/regulatory-tracker/european-union",
    population: "447M",
    gdp: "$17.1T",
    cryptoAdoption: "High",
    regulatoryScore: 9.2,
    categories: ["Trading & Exchanges", "AML/KYC", "Stablecoins", "DeFi Protocols"],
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
    summary: "FCA regulation with comprehensive crypto asset framework post-Brexit",
    keyRegulations: ["Financial Services Act", "MLR 2017", "FSMA", "Economic Crime Act"],
    href: "/regulatory-tracker/united-kingdom",
    population: "67M",
    gdp: "$3.1T",
    cryptoAdoption: "High",
    regulatoryScore: 8.8,
    categories: ["Trading & Exchanges", "AML/KYC", "Securities Law", "Taxation"],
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
    summary: "Pioneer in crypto regulation with clear legal framework since 2017",
    keyRegulations: ["Payment Services Act", "Financial Instruments Act", "JVCEA Rules"],
    href: "/regulatory-tracker/japan",
    population: "125M",
    gdp: "$4.2T",
    cryptoAdoption: "Very High",
    regulatoryScore: 9.5,
    categories: ["Trading & Exchanges", "Stablecoins", "AML/KYC", "CBDC Development"],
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
    summary: "Progressive crypto hub with clear regulatory guidelines and sandbox programs",
    keyRegulations: ["Payment Services Act", "Securities Act", "MAS Guidelines"],
    href: "/regulatory-tracker/singapore",
    population: "5.9M",
    gdp: "$397B",
    cryptoAdoption: "Very High",
    regulatoryScore: 9.0,
    categories: ["Trading & Exchanges", "Securities Law", "DeFi Protocols", "Mining Operations"],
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
    summary: "Complete ban on crypto activities while developing digital yuan (DCEP)",
    keyRegulations: ["PBC Notice", "NDRC Mining Ban", "DCEP Framework"],
    href: "/regulatory-tracker/china",
    population: "1.4B",
    gdp: "$17.7T",
    cryptoAdoption: "Banned",
    regulatoryScore: 2.0,
    categories: ["CBDC Development", "Mining Operations"],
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
    summary: "Provincial and federal oversight with clear tax guidelines and ETF approvals",
    keyRegulations: ["Securities Act", "PCMLTFA", "Income Tax Act", "CIRO Rules"],
    href: "/regulatory-tracker/canada",
    population: "38M",
    gdp: "$2.1T",
    cryptoAdoption: "High",
    regulatoryScore: 8.7,
    categories: ["Trading & Exchanges", "Securities Law", "Taxation", "AML/KYC"],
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
    summary: "ASIC oversight with comprehensive AML/CTF requirements and licensing framework",
    keyRegulations: ["Corporations Act", "AML/CTF Act", "ASIC Guidelines"],
    href: "/regulatory-tracker/australia",
    population: "26M",
    gdp: "$1.6T",
    cryptoAdoption: "High",
    regulatoryScore: 8.3,
    categories: ["Trading & Exchanges", "AML/KYC", "Taxation", "Securities Law"],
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
    summary: "Crypto-friendly with clear DLT Act framework and banking integration",
    keyRegulations: ["DLT Act", "FINMA Guidelines", "Banking Act", "AMLA"],
    href: "/regulatory-tracker/switzerland",
    population: "8.7M",
    gdp: "$807B",
    cryptoAdoption: "Very High",
    regulatoryScore: 9.8,
    categories: ["Trading & Exchanges", "DeFi Protocols", "Stablecoins", "Securities Law"],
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
    summary: "30% crypto tax with regulatory framework development and CBDC pilot",
    keyRegulations: ["Finance Act 2022", "PMLA", "IT Act", "RBI Guidelines"],
    href: "/regulatory-tracker/india",
    population: "1.4B",
    gdp: "$3.7T",
    cryptoAdoption: "Medium",
    regulatoryScore: 6.5,
    categories: ["Taxation", "CBDC Development", "Mining Operations", "AML/KYC"],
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
    summary: "New crypto law with BCB oversight framework and comprehensive regulation",
    keyRegulations: ["Law 14.478/2022", "BCB Regulation", "CVM Rules"],
    href: "/regulatory-tracker/brazil",
    population: "215M",
    gdp: "$2.1T",
    cryptoAdoption: "Medium",
    regulatoryScore: 7.8,
    categories: ["Trading & Exchanges", "Taxation", "AML/KYC", "CBDC Development"],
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
    summary: "Strict KYC requirements with exchange licensing and comprehensive oversight",
    keyRegulations: ["Digital Asset Act", "FATF Guidelines", "FSC Rules"],
    href: "/regulatory-tracker/south-korea",
    population: "52M",
    gdp: "$1.8T",
    cryptoAdoption: "Very High",
    regulatoryScore: 8.9,
    categories: ["Trading & Exchanges", "AML/KYC", "Taxation", "CBDC Development"],
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    region: "Europe",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-04",
    summary: "Leading EU member with comprehensive crypto framework and institutional adoption",
    keyRegulations: ["KWG", "WpHG", "GwG", "MiCA Implementation"],
    href: "/regulatory-tracker/germany",
    population: "83M",
    gdp: "$4.3T",
    cryptoAdoption: "High",
    regulatoryScore: 9.1,
    categories: ["Trading & Exchanges", "Securities Law", "AML/KYC", "Stablecoins"],
  },
  {
    name: "France",
    flag: "🇫🇷",
    region: "Europe",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-03",
    summary: "PSAN licensing regime with AMF oversight and MiCA compliance",
    keyRegulations: ["PACTE Law", "AMF Regulation", "MiCA", "LCBFT"],
    href: "/regulatory-tracker/france",
    population: "68M",
    gdp: "$2.9T",
    cryptoAdoption: "High",
    regulatoryScore: 8.6,
    categories: ["Trading & Exchanges", "Securities Law", "AML/KYC", "DeFi Protocols"],
  },
  {
    name: "Netherlands",
    flag: "🇳🇱",
    region: "Europe",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-12-02",
    summary: "DNB oversight with comprehensive AML framework and MiCA implementation",
    keyRegulations: ["Wwft", "DNB Guidelines", "MiCA", "AFM Rules"],
    href: "/regulatory-tracker/netherlands",
    population: "17M",
    gdp: "$991B",
    cryptoAdoption: "High",
    regulatoryScore: 8.4,
    categories: ["Trading & Exchanges", "AML/KYC", "Stablecoins", "Securities Law"],
  },
  {
    name: "Hong Kong",
    flag: "🇭🇰",
    region: "Asia",
    trading: "legal",
    mining: "restricted",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-11-30",
    summary: "SFC licensing regime with retail trading restrictions and institutional focus",
    keyRegulations: ["SFC Guidelines", "AMLO", "Securities Ordinance"],
    href: "/regulatory-tracker/hong-kong",
    population: "7.5M",
    gdp: "$365B",
    cryptoAdoption: "High",
    regulatoryScore: 7.9,
    categories: ["Trading & Exchanges", "Securities Law", "AML/KYC", "Mining Operations"],
  },
  {
    name: "United Arab Emirates",
    flag: "🇦🇪",
    region: "Middle East",
    trading: "legal",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-11-29",
    summary: "Progressive framework with ADGM and DIFC regulations, crypto-friendly policies",
    keyRegulations: ["VARA Law", "ADGM Rules", "DIFC Regulations"],
    href: "/regulatory-tracker/uae",
    population: "10M",
    gdp: "$507B",
    cryptoAdoption: "Very High",
    regulatoryScore: 9.3,
    categories: ["Trading & Exchanges", "DeFi Protocols", "Stablecoins", "Securities Law"],
  },
  {
    name: "Turkey",
    flag: "🇹🇷",
    region: "Europe/Asia",
    trading: "restricted",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-11-28",
    summary: "Payment restrictions with ongoing regulatory development and CBDC research",
    keyRegulations: ["CBRT Regulation", "CMB Rules", "MASAK Guidelines"],
    href: "/regulatory-tracker/turkey",
    population: "85M",
    gdp: "$819B",
    cryptoAdoption: "Medium",
    regulatoryScore: 5.5,
    categories: ["Mining Operations", "CBDC Development", "Taxation", "AML/KYC"],
  },
  {
    name: "Russia",
    flag: "🇷🇺",
    region: "Europe/Asia",
    trading: "restricted",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-11-27",
    summary: "Mining allowed with payment restrictions and digital ruble development",
    keyRegulations: ["Digital Financial Assets Law", "CBR Regulations"],
    href: "/regulatory-tracker/russia",
    population: "146M",
    gdp: "$2.2T",
    cryptoAdoption: "Medium",
    regulatoryScore: 4.8,
    categories: ["Mining Operations", "CBDC Development", "Taxation"],
  },
  {
    name: "Mexico",
    flag: "🇲🇽",
    region: "North America",
    trading: "restricted",
    mining: "legal",
    taxation: "legal",
    cbdc: "pending",
    lastUpdate: "2024-11-26",
    summary: "Fintech law restrictions with ongoing regulatory clarification efforts",
    keyRegulations: ["Fintech Law", "Banxico Circular", "CNBV Rules"],
    href: "/regulatory-tracker/mexico",
    population: "128M",
    gdp: "$1.7T",
    cryptoAdoption: "Medium",
    regulatoryScore: 6.2,
    categories: ["Trading & Exchanges", "CBDC Development", "Taxation", "AML/KYC"],
  },
]

const recentUpdates = [
  {
    date: "2024-12-15",
    country: "United States",
    title: "SEC Approves Additional Bitcoin ETF Applications from BlackRock and Fidelity",
    type: "Approval",
    impact: "Positive",
    description:
      "Securities and Exchange Commission approves three more Bitcoin ETF applications from major asset managers, bringing total approved Bitcoin ETFs to 11. This marks significant institutional adoption milestone.",
    source: "SEC Press Release 2024-142",
    link: "https://sec.gov/news/press-release/2024-142",
  },
  {
    date: "2024-12-14",
    country: "Singapore",
    title: "MAS Updates Digital Payment Token Guidelines with Enhanced Consumer Protection",
    type: "Update",
    impact: "Neutral",
    description:
      "Monetary Authority of Singapore releases updated guidelines for digital payment token services, introducing stricter consumer protection measures and operational requirements for licensed entities.",
    source: "MAS Notice 626",
    link: "https://mas.gov.sg/regulation/notices/notice-626",
  },
  {
    date: "2024-12-13",
    country: "Switzerland",
    title: "FINMA Clarifies DeFi Regulation Framework with New Guidance Document",
    type: "Clarification",
    impact: "Positive",
    description:
      "Swiss Financial Market Supervisory Authority provides comprehensive clarity on DeFi protocol regulation, addressing governance tokens, liquidity mining, and decentralized autonomous organizations.",
    source: "FINMA Guidance 2024-G05",
    link: "https://finma.ch/en/news/2024/guidance-defi",
  },
  {
    date: "2024-12-12",
    country: "United Kingdom",
    title: "FCA Extends Crypto Asset Consultation Period to March 2025",
    type: "Extension",
    impact: "Neutral",
    description:
      "Financial Conduct Authority extends consultation period for comprehensive crypto asset regulatory framework following industry feedback requesting more time for detailed responses.",
    source: "FCA CP24/19 Amendment",
    link: "https://fca.org.uk/publication/consultation/cp24-19-amendment.pdf",
  },
  {
    date: "2024-12-11",
    country: "Canada",
    title: "OSC Approves First Ethereum ETF with Staking Component",
    type: "Approval",
    impact: "Positive",
    description:
      "Ontario Securities Commission approves the first Ethereum exchange-traded fund in Canada that includes staking rewards, setting precedent for yield-generating crypto ETFs.",
    source: "OSC Decision 2024-PDG-123",
    link: "https://osc.ca/en/securities-law/orders-rulings-decisions/2024/pdg-123",
  },
  {
    date: "2024-12-10",
    country: "European Union",
    title: "MiCA Implementation Guidelines Published by ESMA",
    type: "Guidance",
    impact: "Positive",
    description:
      "European Securities and Markets Authority publishes comprehensive implementation guidelines for Markets in Crypto-Assets regulation, providing clarity for member state adoption.",
    source: "ESMA Guidelines ESMA74-362-2024",
    link: "https://esma.europa.eu/sites/default/files/2024-12/ESMA74-362-2024_Guidelines_MiCA.pdf",
  },
  {
    date: "2024-12-09",
    country: "Australia",
    title: "ASIC Introduces Crypto Custody Licensing Framework",
    type: "New Regulation",
    impact: "Positive",
    description:
      "Australian Securities and Investments Commission introduces comprehensive licensing framework for cryptocurrency custody services, enhancing investor protection and institutional adoption.",
    source: "ASIC Regulatory Guide 289",
    link: "https://asic.gov.au/regulatory-resources/find-a-document/regulatory-guides/rg-289-crypto-custody/",
  },
  {
    date: "2024-12-08",
    country: "Japan",
    title: "FSA Approves Stablecoin Issuance Framework for Banks",
    type: "Approval",
    impact: "Positive",
    description:
      "Financial Services Agency approves framework allowing licensed banks to issue yen-backed stablecoins, marking significant step in Japan's digital currency ecosystem.",
    source: "FSA Notice 2024-15",
    link: "https://jfsa.go.jp/en/news/2024/notice-15.html",
  },
]

const regulatoryCategories = [
  {
    name: "Trading & Exchanges",
    icon: <TrendingUp className="h-5 w-5" />,
    description: "Regulations governing cryptocurrency trading platforms, market makers, and exchange operations",
    count: 127,
    subcategories: ["Exchange Licensing", "Market Making", "Custody Requirements", "Consumer Protection"],
    regulations: [
      {
        title: "US Securities Exchange Act - Crypto Exchange Registration",
        jurisdiction: "United States",
        status: "Active",
        description:
          "Requirements for cryptocurrency exchanges to register as securities exchanges or alternative trading systems",
        lastUpdate: "2024-12-01",
        impact: "High",
        keyProvisions: ["ATS registration", "Market maker oversight", "Customer protection", "Reporting requirements"],
      },
      {
        title: "EU MiCA - Crypto Asset Service Provider (CASP) License",
        jurisdiction: "European Union",
        status: "Active",
        description: "Comprehensive licensing framework for crypto asset service providers across EU member states",
        lastUpdate: "2024-11-15",
        impact: "High",
        keyProvisions: [
          "CASP authorization",
          "Operational requirements",
          "Capital requirements",
          "Governance standards",
        ],
      },
      {
        title: "UK FCA - Crypto Asset Registration",
        jurisdiction: "United Kingdom",
        status: "Active",
        description: "Registration requirements for crypto asset businesses operating in the UK",
        lastUpdate: "2024-10-30",
        impact: "High",
        keyProvisions: ["FCA registration", "AML compliance", "Fit and proper tests", "Consumer warnings"],
      },
      {
        title: "Japan Payment Services Act - Crypto Exchange Licensing",
        jurisdiction: "Japan",
        status: "Active",
        description: "Licensing framework for cryptocurrency exchanges and wallet service providers",
        lastUpdate: "2024-11-20",
        impact: "High",
        keyProvisions: ["Exchange license", "Segregation of funds", "Cold storage requirements", "Regular audits"],
      },
      {
        title: "Singapore Payment Services Act - Digital Payment Token License",
        jurisdiction: "Singapore",
        status: "Active",
        description: "Licensing regime for digital payment token services in Singapore",
        lastUpdate: "2024-12-14",
        impact: "High",
        keyProvisions: ["DPT license", "Technology risk management", "AML/CFT compliance", "Consumer protection"],
      },
    ],
  },
  {
    name: "Mining Operations",
    icon: <Zap className="h-5 w-5" />,
    description:
      "Rules and restrictions on cryptocurrency mining activities, energy consumption, and environmental impact",
    count: 89,
    subcategories: ["Energy Regulations", "Environmental Compliance", "Mining Pools", "Hardware Restrictions"],
    regulations: [
      {
        title: "China Mining Ban - Complete Prohibition",
        jurisdiction: "China",
        status: "Active",
        description: "Complete ban on cryptocurrency mining activities and related services",
        lastUpdate: "2024-06-01",
        impact: "High",
        keyProvisions: [
          "Mining prohibition",
          "Service provider ban",
          "Financial service restrictions",
          "Enforcement measures",
        ],
      },
      {
        title: "EU Energy Efficiency Directive - Mining Disclosure",
        jurisdiction: "European Union",
        status: "Proposed",
        description: "Energy consumption disclosure requirements for cryptocurrency mining operations",
        lastUpdate: "2024-09-15",
        impact: "Medium",
        keyProvisions: [
          "Energy reporting",
          "Sustainability metrics",
          "Environmental impact assessment",
          "Public disclosure",
        ],
      },
      {
        title: "New York CLCPA - Mining Energy Requirements",
        jurisdiction: "United States (NY)",
        status: "Active",
        description: "Climate Leadership and Community Protection Act requirements for mining operations",
        lastUpdate: "2024-08-20",
        impact: "Medium",
        keyProvisions: [
          "Renewable energy targets",
          "Carbon footprint reporting",
          "Environmental review",
          "Community impact",
        ],
      },
      {
        title: "Kazakhstan Mining Tax - Special Economic Regime",
        jurisdiction: "Kazakhstan",
        status: "Active",
        description: "Special tax regime and energy pricing for cryptocurrency mining operations",
        lastUpdate: "2024-07-10",
        impact: "Medium",
        keyProvisions: ["Mining tax rates", "Energy pricing", "Registration requirements", "Export restrictions"],
      },
    ],
  },
  {
    name: "Taxation",
    icon: <DollarSign className="h-5 w-5" />,
    description: "Tax treatment, reporting requirements, and compliance obligations for crypto assets and transactions",
    count: 156,
    subcategories: ["Capital Gains", "Income Tax", "Corporate Tax", "Reporting Requirements"],
    regulations: [
      {
        title: "US Infrastructure Act - Broker Reporting Requirements",
        jurisdiction: "United States",
        status: "Active",
        description: "Expanded definition of brokers and Form 1099 reporting requirements for digital assets",
        lastUpdate: "2024-01-01",
        impact: "High",
        keyProvisions: ["Broker definition", "Form 1099-DA", "Transaction reporting", "$600 threshold"],
      },
      {
        title: "India Finance Act 2022 - 30% Crypto Tax",
        jurisdiction: "India",
        status: "Active",
        description: "30% tax rate on cryptocurrency gains with 1% TDS on transactions",
        lastUpdate: "2024-04-01",
        impact: "High",
        keyProvisions: ["30% tax rate", "1% TDS", "No loss offset", "Reporting requirements"],
      },
      {
        title: "Germany Income Tax Act - Crypto Holdings",
        jurisdiction: "Germany",
        status: "Active",
        description: "Tax treatment of cryptocurrency holdings and trading activities",
        lastUpdate: "2024-03-15",
        impact: "Medium",
        keyProvisions: ["1-year holding period", "Private sale exemption", "Business income rules", "Mining taxation"],
      },
      {
        title: "UK Capital Gains Tax - Crypto Assets",
        jurisdiction: "United Kingdom",
        status: "Active",
        description: "Capital gains tax treatment and reporting requirements for crypto assets",
        lastUpdate: "2024-04-06",
        impact: "Medium",
        keyProvisions: ["CGT rates", "Annual exemption", "Record keeping", "DeFi taxation"],
      },
      {
        title: "Australia CGT - Digital Currency Rules",
        jurisdiction: "Australia",
        status: "Active",
        description: "Capital gains tax rules for digital currency transactions and investments",
        lastUpdate: "2024-07-01",
        impact: "Medium",
        keyProvisions: ["CGT discount", "Personal use exemption", "Business vs investment", "Record keeping"],
      },
    ],
  },
  {
    name: "AML/KYC",
    icon: <Shield className="h-5 w-5" />,
    description: "Anti-money laundering, know-your-customer requirements, and financial crime prevention measures",
    count: 143,
    subcategories: [
      "Customer Due Diligence",
      "Transaction Monitoring",
      "Suspicious Activity Reporting",
      "Record Keeping",
    ],
    regulations: [
      {
        title: "US Bank Secrecy Act - MSB Requirements",
        jurisdiction: "United States",
        status: "Active",
        description: "Money Services Business registration and AML compliance requirements for crypto businesses",
        lastUpdate: "2024-05-15",
        impact: "High",
        keyProvisions: ["MSB registration", "AML program", "SAR filing", "Record keeping"],
      },
      {
        title: "EU 5th Anti-Money Laundering Directive",
        jurisdiction: "European Union",
        status: "Active",
        description: "AML requirements for crypto asset service providers and wallet providers",
        lastUpdate: "2024-01-10",
        impact: "High",
        keyProvisions: ["CASP coverage", "Wallet provider rules", "CDD requirements", "Beneficial ownership"],
      },
      {
        title: "FATF Travel Rule - Crypto Transactions",
        jurisdiction: "Global",
        status: "Active",
        description: "International standard for sharing originator and beneficiary information",
        lastUpdate: "2024-06-30",
        impact: "High",
        keyProvisions: ["$1000 threshold", "Information sharing", "Technical compliance", "Supervisory measures"],
      },
      {
        title: "Singapore AML/CFT - Digital Payment Tokens",
        jurisdiction: "Singapore",
        status: "Active",
        description: "AML and counter-financing of terrorism requirements for DPT service providers",
        lastUpdate: "2024-12-14",
        impact: "High",
        keyProvisions: ["Risk assessment", "CDD measures", "Transaction monitoring", "STR filing"],
      },
    ],
  },
  {
    name: "Securities Law",
    icon: <Scale className="h-5 w-5" />,
    description: "Classification and regulation of crypto assets as securities, investment products, and derivatives",
    count: 98,
    subcategories: ["Token Classification", "ICO Regulations", "Investment Products", "Derivatives Trading"],
    regulations: [
      {
        title: "US Securities Act - Token Registration",
        jurisdiction: "United States",
        status: "Active",
        description: "Securities registration requirements for crypto tokens and investment contracts",
        lastUpdate: "2024-11-30",
        impact: "High",
        keyProvisions: ["Howey test", "Registration requirements", "Exemptions", "Disclosure obligations"],
      },
      {
        title: "EU MiCA - Crypto Asset Classification",
        jurisdiction: "European Union",
        status: "Active",
        description: "Classification framework for crypto assets and securities tokens",
        lastUpdate: "2024-12-30",
        impact: "High",
        keyProvisions: ["Asset categories", "Securities tokens", "Utility tokens", "Stablecoins"],
      },
      {
        title: "UK FCA - Crypto Asset Guidance",
        jurisdiction: "United Kingdom",
        status: "Active",
        description: "Guidance on crypto asset classification and securities regulation",
        lastUpdate: "2024-09-20",
        impact: "Medium",
        keyProvisions: ["Security tokens", "Utility tokens", "Exchange tokens", "Regulatory perimeter"],
      },
      {
        title: "Japan Financial Instruments Act - Crypto Securities",
        jurisdiction: "Japan",
        status: "Active",
        description: "Securities regulation for crypto assets and investment tokens",
        lastUpdate: "2024-10-15",
        impact: "Medium",
        keyProvisions: [
          "Security token regulation",
          "Investment token rules",
          "Disclosure requirements",
          "Trading restrictions",
        ],
      },
    ],
  },
  {
    name: "CBDC Development",
    icon: <Building2 className="h-5 w-5" />,
    description: "Central bank digital currency initiatives, pilot programs, and regulatory frameworks",
    count: 67,
    subcategories: ["Pilot Programs", "Technical Standards", "Privacy Frameworks", "Interoperability"],
    regulations: [
      {
        title: "China Digital Yuan (DCEP) Framework",
        jurisdiction: "China",
        status: "Active",
        description: "Comprehensive framework for digital yuan issuance and circulation",
        lastUpdate: "2024-11-01",
        impact: "High",
        keyProvisions: ["Two-tier system", "Controlled anonymity", "Offline payments", "Programmable money"],
      },
      {
        title: "EU Digital Euro Investigation",
        jurisdiction: "European Union",
        status: "Development",
        description: "ECB investigation phase for potential digital euro implementation",
        lastUpdate: "2024-10-20",
        impact: "Medium",
        keyProvisions: ["Privacy protection", "Offline functionality", "Holding limits", "Distribution model"],
      },
      {
        title: "US Federal Reserve CBDC Research",
        jurisdiction: "United States",
        status: "Research",
        description: "Federal Reserve research and policy considerations for digital dollar",
        lastUpdate: "2024-09-30",
        impact: "Medium",
        keyProvisions: ["Policy framework", "Technology research", "Privacy considerations", "Financial stability"],
      },
      {
        title: "India Digital Rupee Pilot",
        jurisdiction: "India",
        status: "Pilot",
        description: "Reserve Bank of India digital rupee pilot program",
        lastUpdate: "2024-12-01",
        impact: "Medium",
        keyProvisions: ["Retail pilot", "Wholesale pilot", "Interoperability", "Use case testing"],
      },
    ],
  },
  {
    name: "DeFi Protocols",
    icon: <Globe className="h-5 w-5" />,
    description: "Decentralized finance protocol regulation, governance tokens, and smart contract oversight",
    count: 45,
    subcategories: ["Protocol Governance", "Liquidity Mining", "Yield Farming", "DAO Regulations"],
    regulations: [
      {
        title: "US CFTC DeFi Guidance",
        jurisdiction: "United States",
        status: "Active",
        description: "CFTC guidance on DeFi protocols and automated market makers",
        lastUpdate: "2024-12-10",
        impact: "High",
        keyProvisions: ["AMM oversight", "Governance tokens", "Smart contract liability", "Decentralization factors"],
      },
      {
        title: "EU MiCA - DeFi Protocol Coverage",
        jurisdiction: "European Union",
        status: "Active",
        description: "MiCA regulation coverage of DeFi protocols and governance arrangements",
        lastUpdate: "2024-12-30",
        impact: "Medium",
        keyProvisions: [
          "Protocol liability",
          "Governance token classification",
          "Service provider identification",
          "Compliance obligations",
        ],
      },
      {
        title: "Switzerland FINMA DeFi Framework",
        jurisdiction: "Switzerland",
        status: "Active",
        description: "FINMA guidance on DeFi protocol regulation and compliance",
        lastUpdate: "2024-12-13",
        impact: "Medium",
        keyProvisions: [
          "Decentralization assessment",
          "Governance structures",
          "Token classification",
          "Regulatory obligations",
        ],
      },
      {
        title: "Singapore MAS DeFi Consultation",
        jurisdiction: "Singapore",
        status: "Consultation",
        description: "MAS consultation on DeFi protocol regulation and oversight",
        lastUpdate: "2024-11-25",
        impact: "Medium",
        keyProvisions: ["Protocol governance", "Risk management", "Consumer protection", "Market integrity"],
      },
    ],
  },
  {
    name: "Stablecoins",
    icon: <Shield className="h-5 w-5" />,
    description: "Regulation of stablecoin issuance, backing requirements, and redemption mechanisms",
    count: 78,
    subcategories: ["Reserve Requirements", "Audit Standards", "Redemption Rights", "Systemic Risk"],
    regulations: [
      {
        title: "EU MiCA - E-Money Token Requirements",
        jurisdiction: "European Union",
        status: "Active",
        description: "Comprehensive regulation of e-money tokens (stablecoins) under MiCA",
        lastUpdate: "2024-12-30",
        impact: "High",
        keyProvisions: ["Reserve requirements", "Redemption rights", "Liquidity management", "Governance arrangements"],
      },
      {
        title: "US OCC Stablecoin Guidance",
        jurisdiction: "United States",
        status: "Active",
        description: "OCC guidance on national bank stablecoin activities and custody",
        lastUpdate: "2024-09-20",
        impact: "High",
        keyProvisions: ["Bank custody", "Reserve backing", "Risk management", "Operational requirements"],
      },
      {
        title: "UK HM Treasury Stablecoin Regime",
        jurisdiction: "United Kingdom",
        status: "Proposed",
        description: "Proposed regulatory regime for stablecoin issuers and service providers",
        lastUpdate: "2024-11-15",
        impact: "High",
        keyProvisions: [
          "Systemic stablecoins",
          "Safeguarding requirements",
          "Operational resilience",
          "Recovery and resolution",
        ],
      },
      {
        title: "Japan Stablecoin Issuance Framework",
        jurisdiction: "Japan",
        status: "Active",
        description: "Framework allowing banks and registered money transfer agents to issue stablecoins",
        lastUpdate: "2024-12-08",
        impact: "Medium",
        keyProvisions: ["Issuer requirements", "Yen-backed tokens", "Redemption guarantees", "Consumer protection"],
      },
    ],
  },
]

export default function RegulatoryTracker() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [sortBy, setSortBy] = useState("name")
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<(typeof regulatoryCategories)[0] | null>(null)
  const [email, setEmail] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  const regions = ["all", "North America", "Europe", "Asia", "South America", "Middle East", "Oceania", "Europe/Asia"]
  const statuses = ["all", "legal", "restricted", "banned", "pending"]

  const filteredCountries = useMemo(() => {
    return countries
      .filter((country) => {
        const matchesSearch =
          country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          country.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
          country.keyRegulations.some((reg) => reg.toLowerCase().includes(searchTerm.toLowerCase()))

        const matchesRegion = selectedRegion === "all" || country.region === selectedRegion

        const matchesStatus =
          selectedStatus === "all" ||
          country.trading === selectedStatus ||
          country.mining === selectedStatus ||
          country.taxation === selectedStatus ||
          country.cbdc === selectedStatus

        const matchesCategories =
          selectedCategories.length === 0 || selectedCategories.some((cat) => country.categories?.includes(cat))

        return matchesSearch && matchesRegion && matchesStatus && matchesCategories
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "name":
            return a.name.localeCompare(b.name)
          case "score":
            return b.regulatoryScore - a.regulatoryScore
          case "updated":
            return new Date(b.lastUpdate).getTime() - new Date(a.lastUpdate).getTime()
          default:
            return 0
        }
      })
  }, [searchTerm, selectedRegion, selectedStatus, sortBy, selectedCategories])

  const getStatusBadge = (status: keyof typeof regulatoryStatus) => {
    const statusInfo = regulatoryStatus[status]
    return (
      <Badge className={`${statusInfo.color} border-0`}>
        {statusInfo.icon}
        <span className="ml-1">{statusInfo.label}</span>
      </Badge>
    )
  }

  const handleSubscribe = () => {
    if (email) {
      alert(`Subscribed ${email} to regulatory updates!`)
      setEmail("")
      setIsSubscribeOpen(false)
    }
  }

  const handleDownloadReport = () => {
    const reportData = {
      title: "Global Crypto Regulatory Report 2024",
      countries: filteredCountries.length,
      lastUpdated: new Date().toISOString(),
      summary: "Comprehensive analysis of cryptocurrency regulations worldwide",
      data: filteredCountries,
    }

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "crypto-regulatory-report-2024.json"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedRegion("all")
    setSelectedStatus("all")
    setSelectedCategories([])
    setSortBy("name")
  }

  const globalStats = {
    legal: countries.filter((c) => c.trading === "legal").length,
    restricted: countries.filter((c) => c.trading === "restricted" || c.mining === "restricted").length,
    banned: countries.filter((c) => c.trading === "banned").length,
    pending: countries.filter((c) => c.cbdc === "pending").length,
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
            <h1 className="text-5xl font-bold mb-6">Global Crypto Regulatory Tracker</h1>
            <p className="text-xl mb-8 text-blue-100">
              Comprehensive real-time tracking of cryptocurrency regulations across {countries.length}+ jurisdictions
              worldwide
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Globe className="h-4 w-4 mr-1" />
                {countries.length} Countries
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <FileText className="h-4 w-4 mr-1" />
                800+ Regulations
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Calendar className="h-4 w-4 mr-1" />
                Daily Updates
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <BarChart3 className="h-4 w-4 mr-1" />
                Regulatory Scoring
              </Badge>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b">
        <FluidContainer>
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search countries or regulations..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Region" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map((region) => (
                    <SelectItem key={region} value={region}>
                      {region === "all" ? "All Regions" : region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status === "all" ? "All Status" : status.charAt(0).toUpperCase() + status.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="score">Regulatory Score</SelectItem>
                  <SelectItem value="updated">Last Updated</SelectItem>
                </SelectContent>
              </Select>

              <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Advanced Filters
                    {selectedCategories.length > 0 && (
                      <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 text-xs">
                        {selectedCategories.length}
                      </Badge>
                    )}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Advanced Filters</DialogTitle>
                    <DialogDescription>Filter regulations by specific categories and criteria</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Regulatory Categories</Label>
                      <div className="grid grid-cols-1 gap-2 mt-2 max-h-60 overflow-y-auto">
                        {regulatoryCategories.map((category) => (
                          <div key={category.name} className="flex items-center space-x-2">
                            <Checkbox
                              id={category.name}
                              checked={selectedCategories.includes(category.name)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedCategories([...selectedCategories, category.name])
                                } else {
                                  setSelectedCategories(selectedCategories.filter((c) => c !== category.name))
                                }
                              }}
                            />
                            <Label htmlFor={category.name} className="text-sm flex-1">
                              {category.name} ({category.count})
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => setIsFilterOpen(false)} className="flex-1">
                        Apply Filters
                      </Button>
                      <Button variant="outline" onClick={() => setSelectedCategories([])} className="flex-1">
                        Clear All
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              {(searchTerm ||
                selectedRegion !== "all" ||
                selectedStatus !== "all" ||
                selectedCategories.length > 0) && (
                <Button variant="outline" size="sm" onClick={clearFilters}>
                  <X className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              )}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <span>
              Showing {filteredCountries.length} of {countries.length} jurisdictions
            </span>
            {selectedCategories.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {selectedCategories.map((category) => (
                  <Badge key={category} variant="secondary" className="text-xs">
                    {category}
                    <button
                      onClick={() => setSelectedCategories(selectedCategories.filter((c) => c !== category))}
                      className="ml-1 hover:bg-gray-300 rounded-full"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </FluidContainer>
      </section>

      {/* Category Detail Modal */}
      <Dialog open={!!selectedCategory} onOpenChange={() => setSelectedCategory(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedCategory && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  {selectedCategory.icon}
                  <span className="ml-2">{selectedCategory.name}</span>
                  <Badge variant="secondary" className="ml-2">
                    {selectedCategory.count} regulations
                  </Badge>
                </DialogTitle>
                <DialogDescription>{selectedCategory.description}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Subcategories</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCategory.subcategories.map((sub, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {sub}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Key Regulations</h4>
                  <div className="space-y-3">
                    {selectedCategory.regulations.map((regulation, idx) => (
                      <Card key={idx} className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h5 className="font-semibold text-gray-900">{regulation.title}</h5>
                            <p className="text-sm text-gray-600 mb-2">{regulation.jurisdiction}</p>
                          </div>
                          <div className="text-right">
                            <Badge
                              className={`mb-1 ${
                                regulation.impact === "High"
                                  ? "bg-red-100 text-red-800"
                                  : regulation.impact === "Medium"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-green-100 text-green-800"
                              }`}
                            >
                              {regulation.impact} Impact
                            </Badge>
                            <p className="text-xs text-gray-500">Updated: {regulation.lastUpdate}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-3">{regulation.description}</p>
                        <div>
                          <h6 className="text-xs font-medium text-gray-500 mb-1">Key Provisions</h6>
                          <div className="flex flex-wrap gap-1">
                            {regulation.keyProvisions.map((provision, provIdx) => (
                              <Badge key={provIdx} variant="outline" className="text-xs">
                                {provision}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Main Content */}
      <section className="py-16">
        <FluidContainer>
          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="countries">Countries ({filteredCountries.length})</TabsTrigger>
              <TabsTrigger value="updates">Recent Updates ({recentUpdates.length})</TabsTrigger>
              <TabsTrigger value="categories">Categories ({regulatoryCategories.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              {/* Global Statistics */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Legal Jurisdictions</p>
                        <p className="text-3xl font-bold text-green-600">{globalStats.legal}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {((globalStats.legal / countries.length) * 100).toFixed(1)}% of tracked
                        </p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Restricted</p>
                        <p className="text-3xl font-bold text-yellow-600">{globalStats.restricted}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {((globalStats.restricted / countries.length) * 100).toFixed(1)}% of tracked
                        </p>
                      </div>
                      <AlertTriangle className="h-8 w-8 text-yellow-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Banned</p>
                        <p className="text-3xl font-bold text-red-600">{globalStats.banned}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {((globalStats.banned / countries.length) * 100).toFixed(1)}% of tracked
                        </p>
                      </div>
                      <XCircle className="h-8 w-8 text-red-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">CBDC Development</p>
                        <p className="text-3xl font-bold text-blue-600">{globalStats.pending}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {((globalStats.pending / countries.length) * 100).toFixed(1)}% developing
                        </p>
                      </div>
                      <Clock className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Top Regulatory Performers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Top Regulatory Performers
                  </CardTitle>
                  <CardDescription>Countries with the highest regulatory clarity scores</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {countries
                      .sort((a, b) => b.regulatoryScore - a.regulatoryScore)
                      .slice(0, 5)
                      .map((country, index) => (
                        <div key={country.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-semibold text-sm">
                              {index + 1}
                            </div>
                            <span className="text-2xl">{country.flag}</span>
                            <div>
                              <h4 className="font-semibold">{country.name}</h4>
                              <p className="text-sm text-gray-600">{country.cryptoAdoption} adoption</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-blue-600">{country.regulatoryScore}</div>
                            <div className="text-xs text-gray-500">Regulatory Score</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Regulatory Categories */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Regulatory Categories</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {regulatoryCategories.map((category, index) => (
                    <Card
                      key={index}
                      className="hover:shadow-lg transition-shadow h-full cursor-pointer"
                      onClick={() => setSelectedCategory(category)}
                    >
                      <CardContent className="p-6 flex flex-col h-full">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">{category.icon}</div>
                          <h4 className="font-semibold text-gray-900">{category.name}</h4>
                          <ChevronRight className="h-4 w-4 text-gray-400 ml-auto" />
                        </div>
                        <p className="text-sm text-gray-600 mb-4 flex-1">{category.description}</p>
                        <div className="space-y-2">
                          <Badge variant="secondary" className="w-fit">
                            {category.count} regulations
                          </Badge>
                          <div className="flex flex-wrap gap-1">
                            {category.subcategories.slice(0, 2).map((sub, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {sub}
                              </Badge>
                            ))}
                            {category.subcategories.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{category.subcategories.length - 2} more
                              </Badge>
                            )}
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
                {filteredCountries.map((country, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <span className="text-3xl">{country.flag}</span>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{country.name}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                              <span className="flex items-center">
                                <MapPin className="h-3 w-3 mr-1" />
                                {country.region}
                              </span>
                              <span className="flex items-center">
                                <Users className="h-3 w-3 mr-1" />
                                {country.population}
                              </span>
                              <span className="flex items-center">
                                <DollarSign className="h-3 w-3 mr-1" />
                                {country.gdp}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-sm text-gray-500">Regulatory Score</span>
                            <div className="text-lg font-bold text-blue-600">{country.regulatoryScore}/10</div>
                          </div>
                          <p className="text-xs text-gray-500">Updated: {country.lastUpdate}</p>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-4">{country.summary}</p>

                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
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
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-1">Adoption</p>
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              country.cryptoAdoption === "Very High"
                                ? "border-green-500 text-green-700"
                                : country.cryptoAdoption === "High"
                                  ? "border-blue-500 text-blue-700"
                                  : country.cryptoAdoption === "Medium"
                                    ? "border-yellow-500 text-yellow-700"
                                    : "border-red-500 text-red-700"
                            }`}
                          >
                            {country.cryptoAdoption}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {country.keyRegulations.slice(0, 3).map((regulation, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {regulation}
                            </Badge>
                          ))}
                          {country.keyRegulations.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{country.keyRegulations.length - 3} more
                            </Badge>
                          )}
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
                      <p className="text-gray-700 mb-3">{update.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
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
                          <span className="text-sm text-gray-600">{update.source}</span>
                        </div>
                        {update.link && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={update.link} target="_blank" rel="noopener noreferrer">
                              <Newspaper className="h-3 w-3 mr-1" />
                              Read More
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="categories" className="space-y-6">
              <div className="mb-6">
                <p className="text-gray-600">
                  Click on any category below to explore detailed regulations and requirements for that area.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regulatoryCategories.map((category, index) => (
                  <Card
                    key={index}
                    className="hover:shadow-lg transition-shadow h-full cursor-pointer group"
                    onClick={() => setSelectedCategory(category)}
                  >
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg group-hover:bg-blue-200 transition-colors">
                          {category.icon}
                        </div>
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                        <ChevronRight className="h-4 w-4 text-gray-400 ml-auto group-hover:text-gray-600 transition-colors" />
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <CardDescription className="mb-4 flex-1">{category.description}</CardDescription>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">{category.count} regulations</Badge>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">Subcategories:</p>
                          <div className="flex flex-wrap gap-1">
                            {category.subcategories.map((sub, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {sub}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full mt-auto group-hover:bg-blue-50 transition-colors"
                        >
                          <BookOpen className="h-3 w-3 mr-1" />
                          View Regulations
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
              <Dialog open={isSubscribeOpen} onOpenChange={setIsSubscribeOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" variant="secondary">
                    <Bell className="h-5 w-5 mr-2" />
                    Subscribe to Updates
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Subscribe to Regulatory Updates</DialogTitle>
                    <DialogDescription>Get weekly updates on cryptocurrency regulations worldwide</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Update Frequency</Label>
                      <Select defaultValue="weekly">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={handleSubscribe} className="w-full">
                      <Mail className="h-4 w-4 mr-2" />
                      Subscribe Now
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600"
                onClick={handleDownloadReport}
              >
                <Download className="h-5 w-5 mr-2" />
                Download Report
              </Button>
            </div>
          </div>
        </FluidContainer>
      </section>
    </div>
  )
}
