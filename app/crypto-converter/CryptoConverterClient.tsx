"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeftRight, RefreshCw, History, Star } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { toast } from "@/components/ui/use-toast"

type Currency = {
  id: string
  symbol: string
  name: string
  image?: string
  current_price?: number
}

type FiatCurrency = {
  code: string
  name: string
  symbol: string
}

const popularFiats: FiatCurrency[] = [
  { code: "usd", name: "US Dollar", symbol: "$" },
  { code: "eur", name: "Euro", symbol: "€" },
  { code: "gbp", name: "British Pound", symbol: "£" },
  { code: "jpy", name: "Japanese Yen", symbol: "¥" },
  { code: "cad", name: "Canadian Dollar", symbol: "CA$" },
  { code: "aud", name: "Australian Dollar", symbol: "A$" },
  { code: "cny", name: "Chinese Yuan", symbol: "¥" },
  { code: "inr", name: "Indian Rupee", symbol: "₹" },
]

const popularPairs = [
  { from: "bitcoin", to: "usd" },
  { from: "ethereum", to: "usd" },
  { from: "bitcoin", to: "ethereum" },
  { from: "solana", to: "usd" },
  { from: "cardano", to: "usd" },
  { from: "ripple", to: "usd" },
  { from: "dogecoin", to: "usd" },
  { from: "polkadot", to: "usd" },
]

export default function CryptoConverterClient() {
  const [cryptos, setCryptos] = useState<Currency[]>([])
  const [fromCurrency, setFromCurrency] = useState<string>("bitcoin")
  const [toCurrency, setToCurrency] = useState<string>("usd")
  const [fromAmount, setFromAmount] = useState<string>("1")
  const [toAmount, setToAmount] = useState<string>("")
  const [conversionRate, setConversionRate] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isConverting, setIsConverting] = useState<boolean>(false)
  const [recentConversions, setRecentConversions] = useState<any[]>([])
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())
  const [isInitialized, setIsInitialized] = useState<boolean>(false)

  // Fetch list of cryptocurrencies
  const fetchCryptos = useCallback(async () => {
    try {
      setIsLoading(true)
      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1",
        { cache: "no-store" },
      )

      if (!response.ok) {
        throw new Error(`Failed to fetch cryptocurrencies: ${response.status}`)
      }

      const data = await response.json()
      setCryptos(data)
      setIsInitialized(true)
    } catch (error) {
      console.error("Error fetching cryptocurrencies:", error)
      toast({
        title: "Error fetching cryptocurrencies",
        description: "Please try again later",
        variant: "destructive",
      })
      // Set some default cryptocurrencies to prevent errors
      setCryptos([
        { id: "bitcoin", symbol: "btc", name: "Bitcoin" },
        { id: "ethereum", symbol: "eth", name: "Ethereum" },
      ])
      setIsInitialized(true)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Fetch conversion rate
  const fetchConversionRate = useCallback(async () => {
    if (!fromCurrency || !toCurrency || !isInitialized) return

    try {
      setIsConverting(true)

      // If both are cryptocurrencies
      if (!isFiat(fromCurrency) && !isFiat(toCurrency)) {
        const fromResponse = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${fromCurrency}&vs_currencies=usd`,
          { cache: "no-store" },
        )

        const toResponse = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${toCurrency}&vs_currencies=usd`,
          { cache: "no-store" },
        )

        if (!fromResponse.ok || !toResponse.ok) {
          throw new Error("Failed to fetch conversion rates")
        }

        const fromData = await fromResponse.json()
        const toData = await toResponse.json()

        const fromUsdRate = fromData[fromCurrency]?.usd
        const toUsdRate = toData[toCurrency]?.usd

        if (fromUsdRate && toUsdRate) {
          const rate = fromUsdRate / toUsdRate
          setConversionRate(rate)
          calculateToAmount(fromAmount, rate)
        }
      }
      // If converting from crypto to fiat
      else if (!isFiat(fromCurrency) && isFiat(toCurrency)) {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${fromCurrency}&vs_currencies=${toCurrency}`,
          { cache: "no-store" },
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch conversion rate: ${response.status}`)
        }

        const data = await response.json()
        const rate = data[fromCurrency]?.[toCurrency]

        if (rate) {
          setConversionRate(rate)
          calculateToAmount(fromAmount, rate)
        }
      }
      // If converting from fiat to crypto
      else if (isFiat(fromCurrency) && !isFiat(toCurrency)) {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${toCurrency}&vs_currencies=${fromCurrency}`,
          { cache: "no-store" },
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch conversion rate: ${response.status}`)
        }

        const data = await response.json()
        const rate = data[toCurrency]?.[fromCurrency] ? 1 / data[toCurrency][fromCurrency] : null

        if (rate) {
          setConversionRate(rate)
          calculateToAmount(fromAmount, rate)
        }
      }

      // Add to recent conversions
      if (conversionRate) {
        addToRecentConversions()
      }
      setLastUpdated(new Date())
    } catch (error) {
      console.error("Error fetching conversion rate:", error)
      toast({
        title: "Error fetching conversion rate",
        description: "Please try again later",
        variant: "destructive",
      })
    } finally {
      setIsConverting(false)
    }
  }, [fromCurrency, toCurrency, fromAmount, isInitialized, conversionRate])

  // Check if a currency code is a fiat currency
  const isFiat = (code: string): boolean => {
    return popularFiats.some((fiat) => fiat.code === code)
  }

  // Calculate the target amount based on the conversion rate
  const calculateToAmount = (amount: string, rate: number) => {
    if (!rate || !amount) return

    const numericAmount = Number.parseFloat(amount)
    if (isNaN(numericAmount)) return

    const converted = numericAmount * rate
    setToAmount(converted.toFixed(8))
  }

  // Calculate the source amount based on the target amount
  const calculateFromAmount = (amount: string, rate: number) => {
    if (!rate || !amount) return

    const numericAmount = Number.parseFloat(amount)
    if (isNaN(numericAmount)) return

    const converted = numericAmount / rate
    setFromAmount(converted.toFixed(8))
  }

  // Handle from amount change
  const handleFromAmountChange = (value: string) => {
    setFromAmount(value)
    if (conversionRate) {
      calculateToAmount(value, conversionRate)
    }
  }

  // Handle to amount change
  const handleToAmountChange = (value: string) => {
    setToAmount(value)
    if (conversionRate) {
      calculateFromAmount(value, conversionRate)
    }
  }

  // Swap currencies
  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setFromAmount(toAmount || "0")
    setToAmount(fromAmount)
  }

  // Add current conversion to recent conversions
  const addToRecentConversions = () => {
    // Safety check to prevent errors
    if (!fromCurrency || !toCurrency || !isInitialized) return

    const fromCurrencyObj = !isFiat(fromCurrency)
      ? cryptos.find((c) => c.id === fromCurrency) || { id: fromCurrency, name: fromCurrency, symbol: fromCurrency }
      : {
          id: fromCurrency,
          name: popularFiats.find((f) => f.code === fromCurrency)?.name || fromCurrency,
          symbol: fromCurrency,
        }

    const toCurrencyObj = !isFiat(toCurrency)
      ? cryptos.find((c) => c.id === toCurrency) || { id: toCurrency, name: toCurrency, symbol: toCurrency }
      : {
          id: toCurrency,
          name: popularFiats.find((f) => f.code === toCurrency)?.name || toCurrency,
          symbol: toCurrency,
        }

    const newConversion = {
      id: Date.now(),
      fromCurrency: fromCurrencyObj,
      toCurrency: toCurrencyObj,
      fromAmount,
      toAmount,
      rate: conversionRate,
      timestamp: new Date(),
    }

    setRecentConversions((prev) => {
      const updated = [newConversion, ...prev.slice(0, 9)]
      // Store in localStorage
      try {
        localStorage.setItem("recentConversions", JSON.stringify(updated))
      } catch (e) {
        console.error("Failed to save to localStorage:", e)
      }
      return updated
    })
  }

  // Load recent conversions from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("recentConversions")
      if (saved) {
        setRecentConversions(JSON.parse(saved))
      }
    } catch (e) {
      console.error("Failed to load from localStorage:", e)
    }
  }, [])

  // Initial data fetch
  useEffect(() => {
    fetchCryptos()
  }, [fetchCryptos])

  // Fetch conversion rate when currencies change
  useEffect(() => {
    if (fromCurrency && toCurrency && isInitialized) {
      fetchConversionRate()
    }
  }, [fromCurrency, toCurrency, isInitialized, fetchConversionRate])

  // Get currency name
  const getCurrencyName = (id: string): string => {
    if (!id) return "Unknown"

    if (isFiat(id)) {
      return popularFiats.find((f) => f.code === id)?.name || id
    } else {
      return cryptos.find((c) => c.id === id)?.name || id
    }
  }

  // Get currency symbol
  const getCurrencySymbol = (id: string): string => {
    if (!id) return ""

    if (isFiat(id)) {
      return popularFiats.find((f) => f.code === id)?.symbol || ""
    } else {
      const crypto = cryptos.find((c) => c.id === id)
      return crypto?.symbol ? crypto.symbol.toUpperCase() : ""
    }
  }

  // Format timestamp
  const formatTimestamp = (date: Date): string => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date))
  }

  // Find crypto by ID safely
  const findCryptoById = (id: string) => {
    return cryptos.find((c) => c.id === id) || null
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cryptocurrency Converter</h1>
          <p className="text-muted-foreground">
            Convert between cryptocurrencies and fiat currencies with real-time rates
          </p>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-sm text-muted-foreground">Last updated: {formatTimestamp(lastUpdated)}</p>
          <Button variant="outline" size="sm" onClick={fetchConversionRate} disabled={isConverting || !isInitialized}>
            <RefreshCw className={`h-4 w-4 mr-1 ${isConverting ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Currency Converter</CardTitle>
            <CardDescription>Convert between cryptocurrencies and fiat currencies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fromCurrency">From</Label>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <Select value={fromCurrency} onValueChange={setFromCurrency} disabled={isLoading}>
                      <SelectTrigger id="fromCurrency">
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        <div className="p-2 font-medium text-sm">Cryptocurrencies</div>
                        {cryptos.map((crypto) => (
                          <SelectItem key={crypto.id} value={crypto.id}>
                            <div className="flex items-center">
                              {crypto.image && (
                                <img
                                  src={crypto.image || "/placeholder.svg"}
                                  alt={crypto.name}
                                  className="w-5 h-5 mr-2 rounded-full"
                                />
                              )}
                              {crypto.name} ({crypto.symbol.toUpperCase()})
                            </div>
                          </SelectItem>
                        ))}
                        <div className="p-2 font-medium text-sm">Fiat Currencies</div>
                        {popularFiats.map((fiat) => (
                          <SelectItem key={fiat.code} value={fiat.code}>
                            <div className="flex items-center">
                              {fiat.symbol} {fiat.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="w-full">
                    <Input
                      id="fromAmount"
                      type="number"
                      value={fromAmount}
                      onChange={(e) => handleFromAmountChange(e.target.value)}
                      placeholder="0.00"
                      disabled={isLoading}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleSwapCurrencies}
                  disabled={isLoading || isConverting}
                >
                  <ArrowLeftRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="toCurrency">To</Label>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <Select value={toCurrency} onValueChange={setToCurrency} disabled={isLoading}>
                      <SelectTrigger id="toCurrency">
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        <div className="p-2 font-medium text-sm">Fiat Currencies</div>
                        {popularFiats.map((fiat) => (
                          <SelectItem key={fiat.code} value={fiat.code}>
                            <div className="flex items-center">
                              {fiat.symbol} {fiat.name}
                            </div>
                          </SelectItem>
                        ))}
                        <div className="p-2 font-medium text-sm">Cryptocurrencies</div>
                        {cryptos.map((crypto) => (
                          <SelectItem key={crypto.id} value={crypto.id}>
                            <div className="flex items-center">
                              {crypto.image && (
                                <img
                                  src={crypto.image || "/placeholder.svg"}
                                  alt={crypto.name}
                                  className="w-5 h-5 mr-2 rounded-full"
                                />
                              )}
                              {crypto.name} ({crypto.symbol.toUpperCase()})
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="w-full">
                    <Input
                      id="toAmount"
                      type="number"
                      value={toAmount}
                      onChange={(e) => handleToAmountChange(e.target.value)}
                      placeholder="0.00"
                      disabled={isLoading}
                    />
                  </div>
                </div>
              </div>

              {conversionRate && (
                <div className="text-sm text-muted-foreground">
                  <p>
                    1 {getCurrencySymbol(fromCurrency)} = {conversionRate.toFixed(8)} {getCurrencySymbol(toCurrency)}
                  </p>
                </div>
              )}

              <Button
                className="w-full"
                onClick={fetchConversionRate}
                disabled={isLoading || isConverting || !isInitialized}
              >
                {isConverting ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Converting...
                  </>
                ) : (
                  "Convert"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Tabs defaultValue="popular">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="popular">
                <Star className="h-4 w-4 mr-2" />
                Popular Pairs
              </TabsTrigger>
              <TabsTrigger value="history">
                <History className="h-4 w-4 mr-2" />
                Recent Conversions
              </TabsTrigger>
            </TabsList>

            <TabsContent value="popular" className="mt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {popularPairs.map((pair, index) => (
                  <Card key={index} className="overflow-hidden">
                    <CardContent className="p-4">
                      <Button
                        variant="ghost"
                        className="w-full h-full p-0 flex flex-col items-start justify-start hover:bg-transparent"
                        onClick={() => {
                          setFromCurrency(pair.from)
                          setToCurrency(pair.to)
                        }}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center">
                            {!isFiat(pair.from) && (
                              <div className="w-6 h-6 mr-2 rounded-full bg-gray-100 flex items-center justify-center">
                                {getCurrencySymbol(pair.from).charAt(0)}
                              </div>
                            )}
                            <span className="font-medium">{getCurrencySymbol(pair.from)}</span>
                          </div>
                          <ArrowLeftRight className="h-4 w-4 mx-2 text-muted-foreground" />
                          <div className="flex items-center">
                            {!isFiat(pair.to) && (
                              <div className="w-6 h-6 mr-2 rounded-full bg-gray-100 flex items-center justify-center">
                                {getCurrencySymbol(pair.to).charAt(0)}
                              </div>
                            )}
                            <span className="font-medium">{getCurrencySymbol(pair.to)}</span>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground mt-2 text-left w-full">
                          {getCurrencyName(pair.from)} to {getCurrencyName(pair.to)}
                        </div>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="history" className="mt-4">
              {recentConversions.length > 0 ? (
                <div className="space-y-4">
                  {recentConversions.map((conversion) => (
                    <Card key={conversion.id} className="overflow-hidden">
                      <CardContent className="p-4">
                        <Button
                          variant="ghost"
                          className="w-full h-full p-0 flex flex-col items-start justify-start hover:bg-transparent"
                          onClick={() => {
                            if (conversion.fromCurrency?.id && conversion.toCurrency?.id) {
                              setFromCurrency(conversion.fromCurrency.id)
                              setToCurrency(conversion.toCurrency.id)
                              setFromAmount(conversion.fromAmount || "1")
                              setToAmount(conversion.toAmount || "")
                            }
                          }}
                        >
                          <div className="flex items-center justify-between w-full">
                            <div>
                              <span className="font-medium">
                                {conversion.fromAmount} {conversion.fromCurrency?.symbol?.toUpperCase() || ""}
                              </span>
                            </div>
                            <ArrowLeftRight className="h-4 w-4 mx-2 text-muted-foreground" />
                            <div>
                              <span className="font-medium">
                                {conversion.toAmount} {conversion.toCurrency?.symbol?.toUpperCase() || ""}
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between w-full mt-2">
                            <div className="text-xs text-muted-foreground text-left">
                              {conversion.fromCurrency?.name || ""} to {conversion.toCurrency?.name || ""}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {formatTimestamp(new Date(conversion.timestamp))}
                            </div>
                          </div>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">No recent conversions</div>
              )}
            </TabsContent>
          </Tabs>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Market Information</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              ) : (
                <div className="space-y-4">
                  {!isFiat(fromCurrency) && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Current Price:</span>
                      <span className="font-medium">
                        {findCryptoById(fromCurrency)?.current_price
                          ? `$${findCryptoById(fromCurrency)?.current_price?.toLocaleString()}`
                          : "N/A"}
                      </span>
                    </div>
                  )}
                  {!isFiat(toCurrency) && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Current Price:</span>
                      <span className="font-medium">
                        {findCryptoById(toCurrency)?.current_price
                          ? `$${findCryptoById(toCurrency)?.current_price?.toLocaleString()}`
                          : "N/A"}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Data Source:</span>
                    <span className="font-medium">CoinGecko API</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
