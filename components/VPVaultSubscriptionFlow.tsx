"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { ArrowLeft, ArrowRight, Check, ChevronLeft, CreditCard, DollarSign, Lock, Shield, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { toast } from "@/components/ui/use-toast"

// Define the steps in the subscription flow
const STEPS = [
  "Product Description",
  "Investment Amount",
  "Profit Projection",
  "Security Module",
  "Terms & Conditions",
  "Payment Method",
  "Confirmation",
]

// Define the form schema for each step
const investmentSchema = z.object({
  monthlyAmount: z.number().min(100).max(10000),
})

const securitySchema = z.object({
  securityModule: z.enum(["custody", "multisig", "mpc"]),
})

const termsSchema = z.object({
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: "You must accept the terms and conditions to continue" }),
  }),
})

const paymentSchema = z.object({
  paymentMethod: z.enum(["crypto", "card", "bank"]),
  cryptoCurrency: z.string().optional(),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
  bankName: z.string().optional(),
  accountNumber: z.string().optional(),
})

// Define the user type
interface User {
  id: string
  email: string
  name: string
  investmentExperience: "beginner" | "intermediate" | "advanced"
  riskTolerance: "low" | "medium" | "high"
}

interface VPVaultSubscriptionFlowProps {
  user: User
}

export default function VPVaultSubscriptionFlow({ user }: VPVaultSubscriptionFlowProps) {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [subscriptionData, setSubscriptionData] = useState({
    monthlyAmount: 500,
    securityModule: "custody" as "custody" | "multisig" | "mpc",
    acceptTerms: false,
    paymentMethod: "crypto" as "crypto" | "card" | "bank",
    cryptoCurrency: "bitcoin",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    bankName: "",
    accountNumber: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [subscriptionComplete, setSubscriptionComplete] = useState(false)

  // Investment amount form
  const investmentForm = useForm<z.infer<typeof investmentSchema>>({
    resolver: zodResolver(investmentSchema),
    defaultValues: {
      monthlyAmount: subscriptionData.monthlyAmount,
    },
  })

  // Security module form
  const securityForm = useForm<z.infer<typeof securitySchema>>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      securityModule: subscriptionData.securityModule,
    },
  })

  // Terms and conditions form
  const termsForm = useForm<z.infer<typeof termsSchema>>({
    resolver: zodResolver(termsSchema),
    defaultValues: {
      acceptTerms: subscriptionData.acceptTerms,
    },
  })

  // Payment method form
  const paymentForm = useForm<z.infer<typeof paymentSchema>>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      paymentMethod: subscriptionData.paymentMethod,
      cryptoCurrency: subscriptionData.cryptoCurrency,
      cardNumber: subscriptionData.cardNumber,
      cardExpiry: subscriptionData.cardExpiry,
      cardCvc: subscriptionData.cardCvc,
      bankName: subscriptionData.bankName,
      accountNumber: subscriptionData.accountNumber,
    },
  })

  // Calculate projected profits based on investment amount
  const calculateProjections = (monthlyAmount: number) => {
    const years = 3
    const totalInvestment = monthlyAmount * 12 * years

    // Calculate different scenarios (conservative, moderate, optimistic)
    const conservative = {
      multiplier: 5,
      finalValue: totalInvestment * 5,
      profit: totalInvestment * 4,
    }

    const moderate = {
      multiplier: 10,
      finalValue: totalInvestment * 10,
      profit: totalInvestment * 9,
    }

    const optimistic = {
      multiplier: 20,
      finalValue: totalInvestment * 20,
      profit: totalInvestment * 19,
    }

    return { conservative, moderate, optimistic, totalInvestment }
  }

  // Handle form submissions for each step
  const handleInvestmentSubmit = (data: z.infer<typeof investmentSchema>) => {
    setSubscriptionData((prev) => ({ ...prev, monthlyAmount: data.monthlyAmount }))
    nextStep()
  }

  const handleSecuritySubmit = (data: z.infer<typeof securitySchema>) => {
    setSubscriptionData((prev) => ({ ...prev, securityModule: data.securityModule }))
    nextStep()
  }

  const handleTermsSubmit = (data: z.infer<typeof termsSchema>) => {
    setSubscriptionData((prev) => ({ ...prev, acceptTerms: data.acceptTerms }))
    nextStep()
  }

  const handlePaymentSubmit = async (data: z.infer<typeof paymentSchema>) => {
    setSubscriptionData((prev) => ({ ...prev, ...data }))
    nextStep()
  }

  // Handle final submission
  const handleFinalSubmit = async () => {
    setIsSubmitting(true)

    try {
      // In a real app, you would send this data to your API
      const response = await fetch("/api/vp-vault/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          ...subscriptionData,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to complete subscription")
      }

      // Show success message
      setSubscriptionComplete(true)
      toast({
        title: "Subscription Successful",
        description: "Your VP Vault subscription has been activated.",
        duration: 5000,
      })

      // In a real app, you might redirect to a success page or dashboard
      // router.push("/dashboard")
    } catch (error) {
      console.error("Subscription error:", error)
      toast({
        title: "Subscription Failed",
        description: "There was an error processing your subscription. Please try again.",
        variant: "destructive",
        duration: 5000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  // Navigation functions
  const nextStep = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1)
      window.scrollTo(0, 0)
    }
  }

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1)
      window.scrollTo(0, 0)
    }
  }

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  // Render the current step
  const renderStep = () => {
    switch (step) {
      case 0: // Product Description
        return (
          <>
            <CardHeader>
              <CardTitle className="text-2xl">VP Vault - Premium Investment Solution</CardTitle>
              <CardDescription>
                Institutional-grade cryptocurrency security with professional management
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Why Choose VP Vault?
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-blue-800">Professional Management</h4>
                      <p className="text-blue-700 text-sm">
                        Our team of experts actively manages your cryptocurrency portfolio 24/7, optimizing for maximum
                        returns while minimizing risk.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-800">Institutional-Grade Security</h4>
                      <p className="text-blue-700 text-sm">
                        Your assets are protected by the same security infrastructure used by major financial
                        institutions, with multi-layered protection.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-800">Diversified Portfolio</h4>
                      <p className="text-blue-700 text-sm">
                        We strategically diversify your investment across multiple cryptocurrencies and investment
                        strategies to optimize returns.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-blue-800">Potential for High Returns</h4>
                      <p className="text-blue-700 text-sm">
                        Our proprietary investment strategy has historically delivered up to 20x returns over a 3-year
                        period.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-800">Flexible Investment Options</h4>
                      <p className="text-blue-700 text-sm">
                        Start with as little as $100 per month and adjust your investment amount at any time.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-800">Transparent Reporting</h4>
                      <p className="text-blue-700 text-sm">
                        Access detailed performance reports and real-time portfolio updates through your dashboard.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">How VP Vault Works</h3>
                <ol className="space-y-4">
                  <li className="flex">
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 mt-0.5">
                      1
                    </div>
                    <div>
                      <h4 className="font-medium">Set Your Monthly Investment</h4>
                      <p className="text-gray-600 text-sm">
                        Choose how much you want to invest each month, starting from just $100.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 mt-0.5">
                      2
                    </div>
                    <div>
                      <h4 className="font-medium">Select Your Security Preference</h4>
                      <p className="text-gray-600 text-sm">
                        Choose between VP Investments Custody, Multi-Signature Wallet, or MPC Vault Wallet.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 mt-0.5">
                      3
                    </div>
                    <div>
                      <h4 className="font-medium">Set Up Your Payment Method</h4>
                      <p className="text-gray-600 text-sm">
                        Choose to pay with cryptocurrency, credit/debit card, or bank transfer.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 mt-0.5">
                      4
                    </div>
                    <div>
                      <h4 className="font-medium">Watch Your Investment Grow</h4>
                      <p className="text-gray-600 text-sm">
                        Our team of experts manages your portfolio to maximize returns while you track performance in
                        your dashboard.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              <Alert className="bg-amber-50 border-amber-200">
                <AlertTitle className="text-amber-800">Important Notice</AlertTitle>
                <AlertDescription className="text-amber-700">
                  Cryptocurrency investments involve risk and past performance is not indicative of future results.
                  Please read our terms and conditions carefully before investing.
                </AlertDescription>
              </Alert>
            </CardContent>
          </>
        )

      case 1: // Investment Amount
        return (
          <>
            <CardHeader>
              <CardTitle>Set Your Monthly Investment</CardTitle>
              <CardDescription>Choose how much you want to invest in VP Vault each month</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...investmentForm}>
                <form onSubmit={investmentForm.handleSubmit(handleInvestmentSubmit)} className="space-y-8">
                  <FormField
                    control={investmentForm.control}
                    name="monthlyAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Monthly Investment Amount</FormLabel>
                        <div className="space-y-6">
                          <div className="flex items-center justify-center">
                            <div className="text-4xl font-bold text-blue-700">
                              {formatCurrency(field.value)}
                              <span className="text-lg font-normal text-gray-500 ml-2">/ month</span>
                            </div>
                          </div>

                          <FormControl>
                            <Slider
                              min={100}
                              max={10000}
                              step={100}
                              defaultValue={[field.value]}
                              onValueChange={(values) => field.onChange(values[0])}
                              className="py-4"
                            />
                          </FormControl>

                          <div className="flex justify-between text-sm text-gray-500">
                            <span>$100</span>
                            <span>$10,000</span>
                          </div>

                          <div className="flex justify-between gap-4">
                            {[100, 500, 1000, 5000].map((amount) => (
                              <Button
                                key={amount}
                                type="button"
                                variant={field.value === amount ? "default" : "outline"}
                                className="flex-1"
                                onClick={() => field.onChange(amount)}
                              >
                                {formatCurrency(amount)}
                              </Button>
                            ))}
                          </div>
                        </div>
                        <FormDescription>
                          You can change your monthly investment amount at any time after subscribing.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </form>
              </Form>
            </CardContent>
          </>
        )

      case 2: // Profit Projection
        const projections = calculateProjections(subscriptionData.monthlyAmount)
        return (
          <>
            <CardHeader>
              <CardTitle>Your Profit Projection</CardTitle>
              <CardDescription>
                Estimated returns based on your monthly investment of {formatCurrency(subscriptionData.monthlyAmount)}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-6 border border-blue-100">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">3-Year Projection Summary</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Investment</p>
                    <p className="text-2xl font-bold text-blue-700">{formatCurrency(projections.totalInvestment)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Potential Value (Moderate)</p>
                    <p className="text-2xl font-bold text-green-600">
                      {formatCurrency(projections.moderate.finalValue)}
                    </p>
                  </div>
                </div>
              </div>

              <Tabs defaultValue="moderate" className="w-full">
                <TabsList className="grid grid-cols-3 mb-4">
                  <TabsTrigger value="conservative">Conservative</TabsTrigger>
                  <TabsTrigger value="moderate">Moderate</TabsTrigger>
                  <TabsTrigger value="optimistic">Optimistic</TabsTrigger>
                </TabsList>

                <TabsContent value="conservative" className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">Conservative Scenario</h4>
                      <p className="text-sm text-gray-600">5x multiplier over 3 years</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Low Risk</Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Initial Investment</span>
                      <span className="font-medium">{formatCurrency(projections.totalInvestment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Projected Profit</span>
                      <span className="font-medium text-green-600">
                        +{formatCurrency(projections.conservative.profit)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Final Value</span>
                      <span className="font-bold text-green-600">
                        {formatCurrency(projections.conservative.finalValue)}
                      </span>
                    </div>
                  </div>

                  <div className="h-8 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${(projections.conservative.multiplier / 20) * 100}%` }}
                    ></div>
                  </div>
                </TabsContent>

                <TabsContent value="moderate" className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">Moderate Scenario</h4>
                      <p className="text-sm text-gray-600">10x multiplier over 3 years</p>
                    </div>
                    <Badge className="bg-amber-100 text-amber-800">Medium Risk</Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Initial Investment</span>
                      <span className="font-medium">{formatCurrency(projections.totalInvestment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Projected Profit</span>
                      <span className="font-medium text-green-600">+{formatCurrency(projections.moderate.profit)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Final Value</span>
                      <span className="font-bold text-green-600">
                        {formatCurrency(projections.moderate.finalValue)}
                      </span>
                    </div>
                  </div>

                  <div className="h-8 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${(projections.moderate.multiplier / 20) * 100}%` }}
                    ></div>
                  </div>
                </TabsContent>

                <TabsContent value="optimistic" className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">Optimistic Scenario</h4>
                      <p className="text-sm text-gray-600">20x multiplier over 3 years</p>
                    </div>
                    <Badge className="bg-red-100 text-red-800">High Risk</Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Initial Investment</span>
                      <span className="font-medium">{formatCurrency(projections.totalInvestment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Projected Profit</span>
                      <span className="font-medium text-green-600">
                        +{formatCurrency(projections.optimistic.profit)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Final Value</span>
                      <span className="font-bold text-green-600">
                        {formatCurrency(projections.optimistic.finalValue)}
                      </span>
                    </div>
                  </div>

                  <div className="h-8 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500 rounded-full"
                      style={{ width: `${(projections.optimistic.multiplier / 20) * 100}%` }}
                    ></div>
                  </div>
                </TabsContent>
              </Tabs>

              <Alert className="bg-gray-50 border-gray-200">
                <AlertTitle>Important Disclaimer</AlertTitle>
                <AlertDescription className="text-sm">
                  These projections are estimates based on historical performance and market analysis. Actual returns
                  may vary. Cryptocurrency investments involve significant risk and past performance is not indicative
                  of future results.
                </AlertDescription>
              </Alert>
            </CardContent>
          </>
        )

      case 3: // Security Module
        return (
          <>
            <CardHeader>
              <CardTitle>Choose Your Security Module</CardTitle>
              <CardDescription>Select how you want your investment to be secured</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...securityForm}>
                <form onSubmit={securityForm.handleSubmit(handleSecuritySubmit)} className="space-y-6">
                  <FormField
                    control={securityForm.control}
                    name="securityModule"
                    render={({ field }) => (
                      <FormItem className="space-y-6">
                        <FormControl>
                          <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-4">
                            <FormItem className="flex flex-col space-y-0 space-x-0">
                              <FormControl>
                                <div
                                  className={`flex items-start space-x-4 rounded-lg border p-4 ${field.value === "custody" ? "bg-blue-50 border-blue-200" : ""}`}
                                >
                                  <RadioGroupItem value="custody" id="custody" className="mt-1" />
                                  <div className="flex-1">
                                    <label
                                      htmlFor="custody"
                                      className="flex items-center space-x-2 font-medium cursor-pointer"
                                    >
                                      <Shield className="h-5 w-5 text-blue-600" />
                                      <span>VP Investments Custody</span>
                                      <Badge className="ml-auto bg-blue-100 text-blue-800 hover:bg-blue-100">
                                        Recommended
                                      </Badge>
                                    </label>
                                    <div className="text-sm text-gray-600 mt-2">
                                      <p>
                                        Your assets are held in our institutional-grade secure storage system with 24/7
                                        monitoring and insurance coverage.
                                      </p>
                                      <ul className="mt-2 space-y-1 list-disc list-inside text-xs">
                                        <li>Professional portfolio management</li>
                                        <li>Institutional-grade security</li>
                                        <li>$10M insurance policy per account</li>
                                        <li>Seamless trading and rebalancing</li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </FormControl>
                            </FormItem>

                            <FormItem className="flex flex-col space-y-0 space-x-0">
                              <FormControl>
                                <div
                                  className={`flex items-start space-x-4 rounded-lg border p-4 ${field.value === "multisig" ? "bg-blue-50 border-blue-200" : ""}`}
                                >
                                  <RadioGroupItem value="multisig" id="multisig" className="mt-1" />
                                  <div className="flex-1">
                                    <label
                                      htmlFor="multisig"
                                      className="flex items-center space-x-2 font-medium cursor-pointer"
                                    >
                                      <Lock className="h-5 w-5 text-blue-600" />
                                      <span>Multi-Signature Wallet</span>
                                    </label>
                                    <div className="text-sm text-gray-600 mt-2">
                                      <p>
                                        Assets are secured in a multi-signature wallet requiring multiple approvals for
                                        transactions, with you holding one of the keys.
                                      </p>
                                      <ul className="mt-2 space-y-1 list-disc list-inside text-xs">
                                        <li>You control one of the private keys</li>
                                        <li>Multiple signatures required for transactions</li>
                                        <li>Enhanced security against single points of failure</li>
                                        <li>Transparent on-chain verification</li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </FormControl>
                            </FormItem>

                            <FormItem className="flex flex-col space-y-0 space-x-0">
                              <FormControl>
                                <div
                                  className={`flex items-start space-x-4 rounded-lg border p-4 ${field.value === "mpc" ? "bg-blue-50 border-blue-200" : ""}`}
                                >
                                  <RadioGroupItem value="mpc" id="mpc" className="mt-1" />
                                  <div className="flex-1">
                                    <label
                                      htmlFor="mpc"
                                      className="flex items-center space-x-2 font-medium cursor-pointer"
                                    >
                                      <Wallet className="h-5 w-5 text-blue-600" />
                                      <span>MPC Vault Wallet</span>
                                      <Badge className="ml-auto bg-green-100 text-green-800 hover:bg-green-100">
                                        Advanced
                                      </Badge>
                                    </label>
                                    <div className="text-sm text-gray-600 mt-2">
                                      <p>
                                        Cutting-edge Multi-Party Computation technology distributes your private keys
                                        across multiple secure servers for maximum security.
                                      </p>
                                      <ul className="mt-2 space-y-1 list-disc list-inside text-xs">
                                        <li>No single point of failure</li>
                                        <li>Military-grade encryption</li>
                                        <li>Distributed key management</li>
                                        <li>Instant transaction capabilities</li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </FormControl>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </form>
              </Form>
            </CardContent>
          </>
        )

      case 4: // Terms & Conditions
        return (
          <>
            <CardHeader>
              <CardTitle>Terms and Conditions</CardTitle>
              <CardDescription>Please review and accept our terms and conditions</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...termsForm}>
                <form onSubmit={termsForm.handleSubmit(handleTermsSubmit)} className="space-y-6">
                  <div className="bg-gray-50 border rounded-lg p-4 h-64 overflow-y-auto text-sm">
                    <h3 className="font-medium mb-2">VP Vault Investment Terms</h3>
                    <p className="mb-4">
                      By accepting these terms, you agree to the following conditions for your VP Vault investment:
                    </p>

                    <h4 className="font-medium mt-4">1. Investment Structure</h4>
                    <p className="mb-2">
                      VP Vault is a managed cryptocurrency investment service. Your monthly contribution will be used to
                      purchase and manage a diversified portfolio of digital assets on your behalf.
                    </p>

                    <h4 className="font-medium mt-4">2. Risk Disclosure</h4>
                    <p className="mb-2">
                      Cryptocurrency investments involve significant risk. The value of your investment can go down as
                      well as up, and you may get back less than you invest. Past performance is not indicative of
                      future results.
                    </p>

                    <h4 className="font-medium mt-4">3. Fees and Charges</h4>
                    <p className="mb-2">
                      VP Vault charges a 2% annual management fee, calculated monthly based on the total value of your
                      portfolio. There is also a 20% performance fee on profits above the high water mark.
                    </p>

                    <h4 className="font-medium mt-4">4. Withdrawals</h4>
                    <p className="mb-2">
                      You may request withdrawals at any time, subject to a minimum 7-day processing period. Early
                      withdrawals within the first 6 months may incur a 5% early withdrawal fee.
                    </p>

                    <h4 className="font-medium mt-4">5. Security</h4>
                    <p className="mb-2">
                      Depending on your selected security module, different security protocols will apply. All options
                      include comprehensive insurance against theft and hacking.
                    </p>

                    <h4 className="font-medium mt-4">6. Subscription Period</h4>
                    <p className="mb-2">
                      Your VP Vault subscription will continue until canceled. You may adjust your monthly investment
                      amount or cancel at any time through your dashboard.
                    </p>

                    <h4 className="font-medium mt-4">7. Privacy Policy</h4>
                    <p className="mb-2">
                      Your personal and financial information will be handled in accordance with our Privacy Policy,
                      available at vpinvestments.com/privacy.
                    </p>

                    <h4 className="font-medium mt-4">8. Governing Law</h4>
                    <p className="mb-2">
                      These terms are governed by the laws of the jurisdiction in which VP Investments is registered.
                    </p>
                  </div>

                  <FormField
                    control={termsForm.control}
                    name="acceptTerms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I have read and agree to the VP Vault Terms and Conditions, Risk Disclosure, and Privacy
                            Policy
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
                </form>
              </Form>
            </CardContent>
          </>
        )

      case 5: // Payment Method
        return (
          <>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>Choose how you want to pay for your monthly investment</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...paymentForm}>
                <form onSubmit={paymentForm.handleSubmit(handlePaymentSubmit)} className="space-y-6">
                  <FormField
                    control={paymentForm.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem className="space-y-6">
                        <FormLabel>Select Payment Method</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-3 gap-4"
                          >
                            <div
                              className={`flex flex-col items-center justify-center rounded-lg border p-4 cursor-pointer ${field.value === "crypto" ? "bg-blue-50 border-blue-200" : ""}`}
                            >
                              <RadioGroupItem value="crypto" id="crypto" className="sr-only" />
                              <label htmlFor="crypto" className="cursor-pointer text-center">
                                <Wallet className="h-8 w-8 mb-2 mx-auto text-blue-600" />
                                <div className="font-medium">Cryptocurrency</div>
                              </label>
                            </div>

                            <div
                              className={`flex flex-col items-center justify-center rounded-lg border p-4 cursor-pointer ${field.value === "card" ? "bg-blue-50 border-blue-200" : ""}`}
                            >
                              <RadioGroupItem value="card" id="card" className="sr-only" />
                              <label htmlFor="card" className="cursor-pointer text-center">
                                <CreditCard className="h-8 w-8 mb-2 mx-auto text-blue-600" />
                                <div className="font-medium">Credit/Debit Card</div>
                              </label>
                            </div>

                            <div
                              className={`flex flex-col items-center justify-center rounded-lg border p-4 cursor-pointer ${field.value === "bank" ? "bg-blue-50 border-blue-200" : ""}`}
                            >
                              <RadioGroupItem value="bank" id="bank" className="sr-only" />
                              <label htmlFor="bank" className="cursor-pointer text-center">
                                <DollarSign className="h-8 w-8 mb-2 mx-auto text-blue-600" />
                                <div className="font-medium">Bank Transfer</div>
                              </label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {paymentForm.watch("paymentMethod") === "crypto" && (
                    <FormField
                      control={paymentForm.control}
                      name="cryptoCurrency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Select Cryptocurrency</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value || "bitcoin"}
                              className="grid grid-cols-3 gap-4"
                            >
                              <div
                                className={`flex items-center space-x-2 rounded-lg border p-4 cursor-pointer ${field.value === "bitcoin" ? "bg-blue-50 border-blue-200" : ""}`}
                              >
                                <RadioGroupItem value="bitcoin" id="bitcoin" />
                                <label htmlFor="bitcoin" className="cursor-pointer font-medium">
                                  Bitcoin
                                </label>
                              </div>

                              <div
                                className={`flex items-center space-x-2 rounded-lg border p-4 cursor-pointer ${field.value === "ethereum" ? "bg-blue-50 border-blue-200" : ""}`}
                              >
                                <RadioGroupItem value="ethereum" id="ethereum" />
                                <label htmlFor="ethereum" className="cursor-pointer font-medium">
                                  Ethereum
                                </label>
                              </div>

                              <div
                                className={`flex items-center space-x-2 rounded-lg border p-4 cursor-pointer ${field.value === "usdt" ? "bg-blue-50 border-blue-200" : ""}`}
                              >
                                <RadioGroupItem value="usdt" id="usdt" />
                                <label htmlFor="usdt" className="cursor-pointer font-medium">
                                  USDT
                                </label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormDescription>
                            You will receive payment instructions after confirming your subscription.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  {paymentForm.watch("paymentMethod") === "card" && (
                    <div className="space-y-4">
                      <FormField
                        control={paymentForm.control}
                        name="cardNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Card Number</FormLabel>
                            <FormControl>
                              <Input placeholder="1234 5678 9012 3456" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={paymentForm.control}
                          name="cardExpiry"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Expiry Date</FormLabel>
                              <FormControl>
                                <Input placeholder="MM/YY" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={paymentForm.control}
                          name="cardCvc"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>CVC</FormLabel>
                              <FormControl>
                                <Input placeholder="123" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Lock className="h-4 w-4" />
                        <span>Your payment information is encrypted and secure</span>
                      </div>
                    </div>
                  )}

                  {paymentForm.watch("paymentMethod") === "bank" && (
                    <div className="space-y-4">
                      <FormField
                        control={paymentForm.control}
                        name="bankName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Bank Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your bank name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={paymentForm.control}
                        name="accountNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Account Number</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your account number" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Alert className="bg-blue-50 border-blue-200">
                        <AlertDescription className="text-blue-700">
                          You will receive our bank details for setting up your monthly transfer after confirming your
                          subscription.
                        </AlertDescription>
                      </Alert>
                    </div>
                  )}
                </form>
              </Form>
            </CardContent>
          </>
        )

      case 6: // Confirmation
        const confirmationProjections = calculateProjections(subscriptionData.monthlyAmount)
        return (
          <>
            <CardHeader>
              <CardTitle>Confirm Your Subscription</CardTitle>
              <CardDescription>Review your VP Vault subscription details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {subscriptionComplete ? (
                <div className="text-center py-8">
                  <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-700 mb-2">Subscription Successful!</h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Your VP Vault subscription has been activated. You can now track your investment in your dashboard.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/dashboard">
                      <Button className="bg-blue-600 hover:bg-blue-700">Go to Dashboard</Button>
                    </Link>
                    <Link href="/vp-vault">
                      <Button variant="outline">Learn More About VP Vault</Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-blue-900 mb-4">Subscription Summary</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-blue-100">
                        <span className="text-gray-600">Monthly Investment</span>
                        <span className="font-bold">{formatCurrency(subscriptionData.monthlyAmount)}</span>
                      </div>

                      <div className="flex justify-between items-center pb-2 border-b border-blue-100">
                        <span className="text-gray-600">Security Module</span>
                        <span className="font-bold capitalize">
                          {subscriptionData.securityModule === "custody" && "VP Investments Custody"}
                          {subscriptionData.securityModule === "multisig" && "Multi-Signature Wallet"}
                          {subscriptionData.securityModule === "mpc" && "MPC Vault Wallet"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center pb-2 border-b border-blue-100">
                        <span className="text-gray-600">Payment Method</span>
                        <span className="font-bold capitalize">
                          {subscriptionData.paymentMethod === "crypto" &&
                            `Cryptocurrency (${subscriptionData.cryptoCurrency})`}
                          {subscriptionData.paymentMethod === "card" && "Credit/Debit Card"}
                          {subscriptionData.paymentMethod === "bank" && "Bank Transfer"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center pb-2 border-b border-blue-100">
                        <span className="text-gray-600">3-Year Potential Value</span>
                        <span className="font-bold text-green-600">
                          {formatCurrency(confirmationProjections.moderate.finalValue)}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">First Payment Date</span>
                        <span className="font-bold">{new Date().toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <Alert className="bg-amber-50 border-amber-200">
                    <AlertTitle className="text-amber-800">Important Notice</AlertTitle>
                    <AlertDescription className="text-amber-700">
                      By clicking "Confirm Subscription", you agree to the terms and conditions of VP Vault and
                      authorize the recurring monthly payment of {formatCurrency(subscriptionData.monthlyAmount)}.
                    </AlertDescription>
                  </Alert>

                  <Button
                    onClick={handleFinalSubmit}
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Processing..." : "Confirm Subscription"}
                  </Button>
                </>
              )}
            </CardContent>
          </>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <Link href="/dashboard" className="inline-flex items-center text-blue-600 hover:text-blue-800">
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mt-4">VP Vault Subscription</h1>
        <p className="text-gray-600 mt-2">Complete the steps below to start your VP Vault investment journey</p>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-blue-600">
            Step {step + 1} of {STEPS.length}
          </span>
          <span className="text-sm text-gray-500">{STEPS[step]}</span>
        </div>
        <Progress value={((step + 1) / STEPS.length) * 100} className="h-2" />
      </div>

      <Card className="border-0 shadow-sm">
        {renderStep()}
        <CardFooter className="flex justify-between pt-6">
          <Button type="button" variant="outline" onClick={prevStep} disabled={step === 0 || subscriptionComplete}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          {step < STEPS.length - 1 ? (
            <Button
              type="button"
              onClick={() => {
                switch (step) {
                  case 0:
                    nextStep()
                    break
                  case 1:
                    investmentForm.handleSubmit(handleInvestmentSubmit)()
                    break
                  case 2:
                    nextStep()
                    break
                  case 3:
                    securityForm.handleSubmit(handleSecuritySubmit)()
                    break
                  case 4:
                    termsForm.handleSubmit(handleTermsSubmit)()
                    break
                  case 5:
                    paymentForm.handleSubmit(handlePaymentSubmit)()
                    break
                  default:
                    nextStep()
                }
              }}
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            !subscriptionComplete && (
              <Button
                type="button"
                onClick={handleFinalSubmit}
                className="bg-green-600 hover:bg-green-700"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Processing..." : "Confirm Subscription"}
              </Button>
            )
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
