"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"

interface Asset {
  symbol: string
  name: string
  holdings: number
  avgBuyPrice: number
  currentPrice: number
  value: number
  profitLoss: number
  profitLossPercent: number
  change24h: number
  change7d: number
  allocation: number
}

interface AssetsTableProps {
  assets: Asset[]
}

export default function AssetsTable({ assets }: AssetsTableProps) {
  if (assets.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Assets</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No assets in your portfolio yet</p>
            <p className="text-sm text-gray-400">Add your first transaction to get started</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assets</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">24h%</TableHead>
              <TableHead className="text-right">7d%</TableHead>
              <TableHead className="text-right">Holdings</TableHead>
              <TableHead className="text-right">Avg. Buy Price</TableHead>
              <TableHead className="text-right">Profit/Loss</TableHead>
              <TableHead className="text-right">Allocation</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {assets.map((asset) => (
              <TableRow key={asset.symbol}>
                <TableCell>
                  <div>
                    <div className="font-medium">{asset.symbol}</div>
                    <div className="text-sm text-gray-500">{asset.name}</div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  $
                  {asset.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant={asset.change24h >= 0 ? "default" : "destructive"} className="text-xs">
                    {asset.change24h >= 0 ? "+" : ""}
                    {asset.change24h.toFixed(2)}%
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant={asset.change7d >= 0 ? "default" : "destructive"} className="text-xs">
                    {asset.change7d >= 0 ? "+" : ""}
                    {asset.change7d.toFixed(2)}%
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div>
                    <div className="font-medium">
                      {asset.holdings.toFixed(6)} {asset.symbol}
                    </div>
                    <div className="text-sm text-gray-500">
                      ${asset.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  ${asset.avgBuyPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-right">
                  <div
                    className={`flex items-center justify-end space-x-1 ${
                      asset.profitLoss >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {asset.profitLoss >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    <div>
                      <div className="font-medium">
                        {asset.profitLoss >= 0 ? "+" : ""}${asset.profitLoss.toFixed(2)}
                      </div>
                      <div className="text-xs">
                        {asset.profitLossPercent >= 0 ? "+" : ""}
                        {asset.profitLossPercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">{asset.allocation.toFixed(1)}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
