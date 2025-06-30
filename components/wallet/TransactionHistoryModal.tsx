"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

interface TransactionHistoryModalProps {
  isOpen: boolean
  onClose: () => void
}

const mockTransactions = [
  {
    id: "1",
    type: "send",
    asset: "BTC",
    amount: 0.001,
    status: "confirmed",
    date: "2024-01-15 10:30:00",
    hash: "abc123...def456",
  },
  {
    id: "2",
    type: "receive",
    asset: "ETH",
    amount: 0.5,
    status: "confirmed",
    date: "2024-01-14 15:45:00",
    hash: "xyz789...uvw012",
  },
  {
    id: "3",
    type: "send",
    asset: "ADA",
    amount: 100,
    status: "pending",
    date: "2024-01-13 09:15:00",
    hash: "mno345...pqr678",
  },
]

export default function TransactionHistoryModal({ isOpen, onClose }: TransactionHistoryModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>Transaction History</DialogTitle>
          <DialogDescription>View your recent wallet transactions.</DialogDescription>
        </DialogHeader>
        <div className="max-h-[400px] overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Asset</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Hash</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTransactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell>
                    <Badge variant={tx.type === "send" ? "destructive" : "default"}>{tx.type}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{tx.asset}</TableCell>
                  <TableCell className="text-right">{tx.amount}</TableCell>
                  <TableCell>
                    <Badge variant={tx.status === "confirmed" ? "default" : "secondary"}>{tx.status}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{tx.date}</TableCell>
                  <TableCell className="text-sm font-mono">{tx.hash}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export { TransactionHistoryModal }
