"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const transactions = [
  {
    id: "1",
    type: "buy",
    symbol: "BTC",
    quantity: 0.1,
    price: 45000,
    total: 4500,
    date: "2024-01-15",
    status: "completed",
  },
  {
    id: "2",
    type: "sell",
    symbol: "ETH",
    quantity: 2,
    price: 3000,
    total: 6000,
    date: "2024-01-14",
    status: "completed",
  },
  {
    id: "3",
    type: "buy",
    symbol: "ADA",
    quantity: 500,
    price: 1.2,
    total: 600,
    date: "2024-01-13",
    status: "pending",
  },
]

export default function TransactionsTab() {
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>Your recent trading activity</CardDescription>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Transaction
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Asset</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Date</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>
                  <Badge variant={transaction.type === "buy" ? "default" : "secondary"}>
                    {transaction.type.toUpperCase()}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">{transaction.symbol}</TableCell>
                <TableCell className="text-right">{transaction.quantity}</TableCell>
                <TableCell className="text-right">${transaction.price.toLocaleString()}</TableCell>
                <TableCell className="text-right">${transaction.total.toLocaleString()}</TableCell>
                <TableCell className="text-right">{transaction.date}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                    {transaction.status}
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

export { TransactionsTab }
