"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, FileText, DollarSign, Users, Package } from "lucide-react"
import Link from "next/link"

const reports = [
  { id: 1, name: "Profit & Loss", description: "View income, expenses, and net profit", icon: TrendingUp, color: "bg-green-500" },
  { id: 2, name: "Balance Sheet", description: "Assets, liabilities, and equity overview", icon: BarChart3, color: "bg-blue-500" },
  { id: 3, name: "Income Summary", description: "Detailed income analysis", icon: DollarSign, color: "bg-emerald-500" },
  { id: 4, name: "Expense Summary", description: "Detailed expense analysis", icon: FileText, color: "bg-red-500" },
  { id: 5, name: "Tax Summary", description: "Tax liability and payments", icon: FileText, color: "bg-orange-500" },
  { id: 6, name: "Customer Report", description: "Customer analysis and insights", icon: Users, color: "bg-purple-500" },
  { id: 7, name: "Vendor Report", description: "Vendor analysis and payments", icon: Users, color: "bg-pink-500" },
  { id: 8, name: "Inventory Report", description: "Stock levels and movements", icon: Package, color: "bg-indigo-500" },
]

export default function ReportsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">
            Generate and view financial reports
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => {
            const Icon = report.icon
            return (
              <Card key={report.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${report.color} text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{report.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {report.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Generate Report
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
            <CardDescription>
              Your recently generated reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <p className="font-medium">Profit & Loss - January 2024</p>
                  <p className="text-sm text-muted-foreground">Generated on 2024-01-15</p>
                </div>
                <Button variant="ghost" size="sm">
                  Download
                </Button>
              </div>
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <p className="font-medium">Income Summary - Q4 2023</p>
                  <p className="text-sm text-muted-foreground">Generated on 2024-01-10</p>
                </div>
                <Button variant="ghost" size="sm">
                  Download
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Customer Report - December 2023</p>
                  <p className="text-sm text-muted-foreground">Generated on 2024-01-05</p>
                </div>
                <Button variant="ghost" size="sm">
                  Download
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
