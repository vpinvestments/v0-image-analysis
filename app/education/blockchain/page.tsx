import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { Code, Clock, BookOpen, Play, ArrowLeft, Database, Globe, Zap, Shield, Layers, Terminal } from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

const courses = [
  {
    id: 1,
    title: "Blockchain Fundamentals",
    description: "Understand blockchain technology, consensus mechanisms, and distributed systems",
    duration: "4 hours",
    lessons: 16,
    level: "Beginner",
    progress: 0,
    topics: ["Blockchain Basics", "Consensus Algorithms", "Cryptography", "Distributed Systems"],
    icon: <Database className="h-5 w-5" />,
  },
  {
    id: 2,
    title: "Solidity Programming",
    description: "Learn Solidity programming language for Ethereum smart contract development",
    duration: "8 hours",
    lessons: 24,
    level: "Intermediate",
    progress: 0,
    topics: ["Solidity Syntax", "Smart Contracts", "Gas Optimization", "Security Patterns"],
    icon: <Code className="h-5 w-5" />,
  },
  {
    id: 3,
    title: "Smart Contract Development",
    description: "Build, test, and deploy smart contracts on various blockchain networks",
    duration: "6 hours",
    lessons: 20,
    level: "Intermediate",
    progress: 0,
    topics: ["Contract Design", "Testing", "Deployment", "Upgradability"],
    icon: <Layers className="h-5 w-5" />,
  },
  {
    id: 4,
    title: "DApp Development",
    description: "Create decentralized applications with modern web technologies and Web3 integration",
    duration: "10 hours",
    lessons: 30,
    level: "Advanced",
    progress: 0,
    topics: ["React + Web3", "MetaMask Integration", "IPFS", "Frontend Development"],
    icon: <Globe className="h-5 w-5" />,
  },
  {
    id: 5,
    title: "DeFi Protocol Development",
    description: "Build decentralized finance protocols including DEXs, lending platforms, and yield farms",
    duration: "12 hours",
    lessons: 35,
    level: "Expert",
    progress: 0,
    topics: ["AMM Development", "Lending Protocols", "Yield Farming", "Governance"],
    icon: <Zap className="h-5 w-5" />,
  },
  {
    id: 6,
    title: "Blockchain Security",
    description: "Learn security best practices, audit techniques, and vulnerability prevention",
    duration: "6 hours",
    lessons: 22,
    level: "Advanced",
    progress: 0,
    topics: ["Security Audits", "Common Vulnerabilities", "Best Practices", "Formal Verification"],
    icon: <Shield className="h-5 w-5" />,
  },
]

const developmentTips = [
  {
    title: "Start with Ethereum",
    description: "Begin with Ethereum as it has the most resources and active developer community",
    icon: <Code className="h-5 w-5 text-blue-600" />,
  },
  {
    title: "Test Everything",
    description: "Always write comprehensive tests for your smart contracts before deployment",
    icon: <Terminal className="h-5 w-5 text-green-600" />,
  },
  {
    title: "Security First",
    description: "Prioritize security in every aspect of your blockchain development",
    icon: <Shield className="h-5 w-5 text-red-600" />,
  },
  {
    title: "Gas Optimization",
    description: "Learn to optimize gas usage to make your contracts more efficient and cost-effective",
    icon: <Zap className="h-5 w-5 text-yellow-600" />,
  },
]

const blockchainPlatforms = [
  {
    name: "Ethereum",
    language: "Solidity",
    consensus: "Proof of Stake",
    difficulty: "Medium",
    popularity: "Very High",
  },
  {
    name: "Binance Smart Chain",
    language: "Solidity",
    consensus: "Proof of Stake",
    difficulty: "Medium",
    popularity: "High",
  },
  {
    name: "Polygon",
    language: "Solidity",
    consensus: "Proof of Stake",
    difficulty: "Medium",
    popularity: "High",
  },
  {
    name: "Solana",
    language: "Rust",
    consensus: "Proof of History",
    difficulty: "High",
    popularity: "High",
  },
  {
    name: "Cardano",
    language: "Haskell/Plutus",
    consensus: "Proof of Stake",
    difficulty: "High",
    popularity: "Medium",
  },
  {
    name: "Avalanche",
    language: "Solidity",
    consensus: "Avalanche Consensus",
    difficulty: "Medium",
    popularity: "Medium",
  },
]

const developmentTools = [
  { name: "Hardhat", category: "Development Framework", description: "Ethereum development environment" },
  { name: "Truffle", category: "Development Framework", description: "Smart contract development suite" },
  { name: "Remix", category: "IDE", description: "Browser-based Solidity IDE" },
  { name: "MetaMask", category: "Wallet", description: "Browser extension wallet for testing" },
  { name: "Ganache", category: "Blockchain", description: "Personal blockchain for development" },
  { name: "OpenZeppelin", category: "Library", description: "Secure smart contract library" },
  { name: "Web3.js", category: "Library", description: "JavaScript library for blockchain interaction" },
  { name: "Ethers.js", category: "Library", description: "Modern Web3 library for Ethereum" },
]

export default function BlockchainEducation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-16">
        <FluidContainer>
          <div className="max-w-4xl mx-auto">
            <Button variant="ghost" className="text-white hover:bg-white/10 mb-6" asChild>
              <Link href="/education">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Education Center
              </Link>
            </Button>
            <div className="flex items-center mb-6">
              <div className="p-3 bg-white/10 rounded-lg mr-4">
                <Code className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Blockchain Development</h1>
                <p className="text-xl text-purple-100">
                  Master blockchain development from smart contracts to full-stack DApps
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Clock className="h-4 w-4 mr-1" />
                46 Total Hours
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <BookOpen className="h-4 w-4 mr-1" />
                147 Lessons
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                Beginner to Expert
              </Badge>
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Development Tips */}
      <section className="py-12 bg-white">
        <FluidContainer>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Essential Development Tips</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {developmentTips.map((tip, index) => (
              <Card key={index} className="border-l-4 border-l-purple-500 h-full flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center space-x-2">
                    {tip.icon}
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-gray-600 text-sm">{tip.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Blockchain Platforms */}
      <section className="py-12 bg-gray-50">
        <FluidContainer>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Blockchain Platforms</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blockchainPlatforms.map((platform, index) => (
              <Card key={index} className="h-full flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <CardTitle className="text-lg">{platform.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Language:</span>
                    <span className="font-medium">{platform.language}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Consensus:</span>
                    <span className="font-medium text-xs">{platform.consensus}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Difficulty:</span>
                    <Badge variant={platform.difficulty === "High" ? "destructive" : "secondary"} className="text-xs">
                      {platform.difficulty}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Popularity:</span>
                    <Badge
                      variant={
                        platform.popularity === "Very High"
                          ? "default"
                          : platform.popularity === "High"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {platform.popularity}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Development Tools */}
      <section className="py-12 bg-white">
        <FluidContainer>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Essential Development Tools</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {developmentTools.map((tool, index) => (
              <Card key={index} className="h-full flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <CardTitle className="text-lg">{tool.name}</CardTitle>
                  <Badge variant="outline" className="w-fit text-xs">
                    {tool.category}
                  </Badge>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-gray-600 text-sm">{tool.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Courses */}
      <section className="py-16">
        <FluidContainer>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Development Courses</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Master blockchain development with hands-on courses from basics to advanced DeFi protocols
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {courses.map((course) => (
              <Card key={course.id} className="group hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">{course.icon}</div>
                      <div>
                        <CardTitle className="group-hover:text-purple-600 transition-colors">{course.title}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {course.duration}
                          </span>
                          <span className="flex items-center">
                            <BookOpen className="h-4 w-4 mr-1" />
                            {course.lessons} lessons
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        course.level === "Beginner"
                          ? "default"
                          : course.level === "Expert"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {course.level}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 flex-1 flex flex-col">
                  <p className="text-gray-600">{course.description}</p>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="text-gray-600">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>

                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-medium text-gray-700">What you'll learn:</p>
                    <div className="flex flex-wrap gap-2">
                      {course.topics.map((topic, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full group-hover:bg-purple-600 transition-colors mt-auto">
                    <Play className="h-4 w-4 mr-2" />
                    Start Course
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </FluidContainer>
      </section>

      {/* Learning Path */}
      <section className="py-16 bg-white">
        <FluidContainer>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Recommended Learning Path</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow this structured path to become a proficient blockchain developer
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  step: 1,
                  title: "Blockchain Fundamentals",
                  description: "Understand the technology",
                  time: "Week 1-2",
                },
                { step: 2, title: "Solidity Programming", description: "Learn the language", time: "Week 3-6" },
                {
                  step: 3,
                  title: "Smart Contract Development",
                  description: "Build your first contracts",
                  time: "Week 7-9",
                },
                { step: 4, title: "DApp Development", description: "Create full applications", time: "Week 10-12" },
                { step: 5, title: "Blockchain Security", description: "Secure your code", time: "Week 13-14" },
                { step: 6, title: "DeFi Protocol Development", description: "Advanced protocols", time: "Week 15-18" },
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                  <div className="text-sm text-gray-500">{item.time}</div>
                </div>
              ))}
            </div>
          </div>
        </FluidContainer>
      </section>
    </div>
  )
}
