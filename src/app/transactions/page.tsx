"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Plus, Search, Edit, Trash2, Eye, ArrowUpRight, ArrowDownRight } from "lucide-react"
import Link from "next/link"

const transactions = [
  { id: 1, number: "TRX-001", type: "income", account: "Main Bank Account", description: "Invoice Payment - Acme Corp", amount: "$1,234.00", paidAt: "2024-01-15", category: "Sales" },
  { id: 2, number: "TRX-002", type: "expense", account: "Main Bank Account", description: "Office Supplies", amount: "$145.50", paidAt: "2024-01-14", category: "Operating Expenses" },
  { id: 3, number: "TRX-003", type: "income", account: "Business Account", description: "Service Payment", amount: "$2,100.00", paidAt: "2024-01-13", category: "Services" },
  { id: 4, number: "TRX-004", type: "expense", account: "Main Bank Account", description: "Supplier Payment", amount: "$850.00", paidAt: "2024-01-12", category: "Cost of Goods" },
  { id: 5, number: "TRX-005", type: "income-transfer", account: "Savings Account", description: "Transfer from Main Account", amount: "$5,000.00", paidAt: "2024-01-11", category: "Transfer" },
]

export default function TransactionsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
            <p className="text-muted-foreground">
              Manage income, expenses, and transfers
            </p>
          </div>
          <Link href="/transactions/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Transaction
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Transactions</CardTitle>
            <CardDescription>
              View and manage all financial transactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search transactions..."
                  className="pl-8"
                />
              </div>
              <Select defaultValue="all" className="w-[180px]">
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
                <option value="income-transfer">Transfers</option>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Number</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Account</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">{transaction.number}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {transaction.type.includes("income") ? (
                          <ArrowUpRight className="h-4 w-4 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 text-red-500" />
                        )}
                        <Badge variant={
                          transaction.type.includes("income") ? "success" :
                          transaction.type.includes("expense") ? "destructive" :
                          "outline"
                        }>
                          {transaction.type}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>{transaction.account}</TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>{transaction.category}</TableCell>
                    <TableCell>{transaction.paidAt}</TableCell>
                    <TableCell className={`font-semibold ${
                      transaction.type.includes("income") ? "text-green-600" : "text-red-600"
                    }`}>
                      {transaction.type.includes("income") ? "+" : "-"}{transaction.amount}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
