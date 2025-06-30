"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const assets = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    quantity: 0.5,
    price: 45000,
    value: 22500,
    change: 2.5,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    quantity: 5,
    price: 3000,
    value: 15000,
    change: -1.2,
  },
  {
    symbol: "ADA",
    name: "Cardano",
    quantity: 1000,
    price: 1.2,
    value: 1200,
    change: 5.8,
  },
]

export default function AssetsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Assets</CardTitle>
        <CardDescription>Current holdings and their performance</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Value</TableHead>
              <TableHead className="text-right">24h Change</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {assets.map((asset) => (
              <TableRow key={asset.symbol}>
                <TableCell className="font-medium">
                  <div>
                    <div className="font-semibold">{asset.symbol}</div>
                    <div className="text-sm text-muted-foreground">{asset.name}</div>
                  </div>
                </TableCell>
                <TableCell className="text-right">{asset.quantity}</TableCell>
                <TableCell className="text-right">${asset.price.toLocaleString()}</TableCell>
                <TableCell className="text-right">${asset.value.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={asset.change > 0 ? "default" : "destructive"}>
                    {asset.change > 0 ? "+" : ""}
                    {asset.change}%
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export { AssetsTable }
