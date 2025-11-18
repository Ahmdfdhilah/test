"use client"

import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DollarSign,
  TrendingUp,
  Users,
  FileText,
  ShoppingCart,
  Wallet,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up",
    icon: DollarSign,
    description: "From last month",
  },
  {
    title: "Active Customers",
    value: "2,350",
    change: "+180",
    trend: "up",
    icon: Users,
    description: "New this month",
  },
  {
    title: "Pending Invoices",
    value: "125",
    change: "-12",
    trend: "down",
    icon: FileText,
    description: "Since last week",
  },
  {
    title: "Total Products",
    value: "1,234",
    change: "+23",
    trend: "up",
    icon: ShoppingCart,
    description: "Active items",
  },
]

const recentTransactions = [
  { id: 1, type: "Income", description: "Invoice #INV-001", amount: "$1,234.00", date: "2024-01-15", status: "completed" },
  { id: 2, type: "Expense", description: "Supplier Payment", amount: "$850.00", date: "2024-01-14", status: "completed" },
  { id: 3, type: "Income", description: "Invoice #INV-002", amount: "$2,100.00", date: "2024-01-14", status: "pending" },
  { id: 4, type: "Expense", description: "Office Supplies", amount: "$145.50", date: "2024-01-13", status: "completed" },
  { id: 5, type: "Income", description: "Invoice #INV-003", amount: "$3,250.00", date: "2024-01-12", status: "completed" },
]

const recentInvoices = [
  { id: "INV-001", customer: "Acme Corp", amount: "$1,234.00", status: "paid", dueDate: "2024-01-20" },
  { id: "INV-002", customer: "Tech Solutions", amount: "$2,100.00", status: "pending", dueDate: "2024-01-22" },
  { id: "INV-003", customer: "Global Industries", amount: "$3,250.00", status: "paid", dueDate: "2024-01-18" },
  { id: "INV-004", customer: "Startup Inc", amount: "$890.00", status: "overdue", dueDate: "2024-01-10" },
]

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your business today.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="flex items-center text-xs text-muted-foreground mt-1">
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
                    )}
                    <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>
                      {stat.change}
                    </span>
                    <span className="ml-1">{stat.description}</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>
                Latest transactions across all accounts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${
                        transaction.type === "Income"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}>
                        <Wallet className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{transaction.description}</p>
                        <p className="text-xs text-muted-foreground">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${
                        transaction.type === "Income" ? "text-green-600" : "text-red-600"
                      }`}>
                        {transaction.type === "Income" ? "+" : "-"}{transaction.amount}
                      </p>
                      <Badge variant={transaction.status === "completed" ? "success" : "warning"} className="text-xs">
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Invoices</CardTitle>
              <CardDescription>
                Latest invoices and their status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentInvoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium">{invoice.id}</p>
                      <p className="text-xs text-muted-foreground">{invoice.customer}</p>
                      <p className="text-xs text-muted-foreground">Due: {invoice.dueDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{invoice.amount}</p>
                      <Badge
                        variant={
                          invoice.status === "paid"
                            ? "success"
                            : invoice.status === "overdue"
                            ? "destructive"
                            : "warning"
                        }
                        className="text-xs"
                      >
                        {invoice.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
