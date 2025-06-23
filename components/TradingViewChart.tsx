"use client"

import { useEffect, useRef } from "react"

interface TradingViewChartProps {
  symbol: string
  containerId: string
  height?: number
  interval?: string
  theme?: "light" | "dark"
  studies?: string[]
}

export default function TradingViewChart({
  symbol,
  containerId,
  height = 320,
  interval = "1H",
  theme = "light",
  studies = [],
}: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetRef = useRef<any>(null)

  // Function to get the appropriate trading symbol
  const getTradingSymbol = (cryptoSymbol: string) => {
    const upperSymbol = cryptoSymbol.toUpperCase()

    // Handle stablecoins and problematic pairs
    switch (upperSymbol) {
      case "USDT":
      case "USDC":
      case "BUSD":
      case "DAI":
      case "TUSD":
        return `COINBASE:${upperSymbol}USD`
      case "STETH":
        return `COINBASE:ETHUSDT`
      case "BTC":
        return `COINBASE:BTCUSD`
      case "ETH":
        return `COINBASE:ETHUSD`
      case "LTC":
        return `COINBASE:LTCUSD`
      case "BCH":
        return `COINBASE:BCHUSD`
      case "LINK":
        return `COINBASE:LINKUSD`
      case "ADA":
        return `COINBASE:ADAUSD`
      case "DOT":
        return `COINBASE:DOTUSD`
      case "UNI":
        return `COINBASE:UNIUSD`
      case "MATIC":
        return `COINBASE:MATICUSD`
      case "AVAX":
        return `COINBASE:AVAXUSD`
      case "ATOM":
        return `COINBASE:ATOMUSD`
      case "XLM":
        return `COINBASE:XLMUSD`
      case "ALGO":
        return `COINBASE:ALGOUSD`
      default:
        // For other cryptocurrencies, try Binance first, fallback to Coinbase
        return `BINANCE:${upperSymbol}USDT`
    }
  }

  useEffect(() => {
    const loadTradingViewScript = () => {
      return new Promise<void>((resolve) => {
        if (typeof window !== "undefined" && (window as any).TradingView) {
          resolve()
          return
        }

        const script = document.createElement("script")
        script.src = "https://s3.tradingview.com/tv.js"
        script.async = true
        script.onload = () => resolve()
        document.head.appendChild(script)
      })
    }

    const initChart = async () => {
      try {
        await loadTradingViewScript()

        if (containerRef.current && (window as any).TradingView && !widgetRef.current) {
          // Clear any existing content
          containerRef.current.innerHTML = ""

          const tradingSymbol = getTradingSymbol(symbol)

          widgetRef.current = new (window as any).TradingView.widget({
            width: "100%",
            height: height,
            symbol: tradingSymbol,
            interval: interval,
            timezone: "Etc/UTC",
            theme: theme,
            style: "1",
            locale: "en",
            toolbar_bg: "#f1f3f6",
            enable_publishing: false,
            hide_top_toolbar: false,
            hide_legend: false,
            save_image: false,
            container_id: containerId,
            studies: studies.length > 0 ? studies : undefined,
            overrides: {
              "paneProperties.background": theme === "dark" ? "#1a1a1a" : "#ffffff",
              "paneProperties.vertGridProperties.color": theme === "dark" ? "#2a2a2a" : "#f0f0f0",
              "paneProperties.horzGridProperties.color": theme === "dark" ? "#2a2a2a" : "#f0f0f0",
              "symbolWatermarkProperties.transparency": 90,
              "scalesProperties.textColor": theme === "dark" ? "#d1d4dc" : "#131722",
            },
            disabled_features: ["use_localstorage_for_settings"],
            enabled_features: ["study_templates"],
          })
        }
      } catch (error) {
        console.error("Error loading TradingView chart:", error)
      }
    }

    initChart()

    return () => {
      // Dispose of the widget safely
      if (widgetRef.current) {
        try {
          // Some widget builds expose remove() or dispose()
          if (typeof widgetRef.current.remove === "function") {
            widgetRef.current.remove()
          } else if (typeof widgetRef.current.dispose === "function") {
            widgetRef.current.dispose()
          }
        } catch {
          /* noop — ignore TradingView’s internal detach errors */
        }
        widgetRef.current = null
      }

      // Ensure the container is completely cleared
      if (containerRef.current) {
        containerRef.current.innerHTML = ""
      }
    }
  }, [symbol, containerId, height, interval, theme, studies])

  return <div ref={containerRef} id={containerId} className="w-full" style={{ height: `${height}px` }} />
}
