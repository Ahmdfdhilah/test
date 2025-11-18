"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Plus, Search, Edit, Trash2, Eye, Download, Send } from "lucide-react"
import Link from "next/link"

const documents = [
  { id: 1, type: "invoice", number: "INV-2024-001", contactName: "Acme Corp", amount: "$1,234.00", status: "paid", issuedAt: "2024-01-15", dueAt: "2024-02-15" },
  { id: 2, type: "bill", number: "BILL-2024-001", contactName: "Tech Supplies Inc", amount: "$850.00", status: "pending", issuedAt: "2024-01-14", dueAt: "2024-02-14" },
  { id: 3, type: "invoice", number: "INV-2024-002", contactName: "Global Industries", amount: "$3,250.00", status: "sent", issuedAt: "2024-01-13", dueAt: "2024-02-13" },
  { id: 4, type: "bill", number: "BILL-2024-002", contactName: "Office Solutions", amount: "$450.00", status: "paid", issuedAt: "2024-01-12", dueAt: "2024-02-12" },
  { id: 5, type: "invoice", number: "INV-2024-003", contactName: "Startup Inc", amount: "$890.00", status: "overdue", issuedAt: "2023-12-15", dueAt: "2024-01-15" },
]

export default function DocumentsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
            <p className="text-muted-foreground">
              Manage invoices, bills, and recurring documents
            </p>
          </div>
          <Link href="/documents/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Document
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Documents</CardTitle>
            <CardDescription>
              View and manage all financial documents
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search documents..."
                  className="pl-8"
                />
              </div>
              <Select defaultValue="all" className="w-[180px]">
                <option value="all">All Types</option>
                <option value="invoice">Invoices</option>
                <option value="bill">Bills</option>
                <option value="invoice-recurring">Recurring Invoices</option>
                <option value="bill-recurring">Recurring Bills</option>
              </Select>
              <Select defaultValue="all" className="w-[180px]">
                <option value="all">All Statuses</option>
                <option value="draft">Draft</option>
                <option value="sent">Sent</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="overdue">Overdue</option>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Number</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Issued Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.number}</TableCell>
                    <TableCell>
                      <Badge variant={doc.type === "invoice" ? "default" : "secondary"}>
                        {doc.type}
                      </Badge>
                    </TableCell>
                    <TableCell>{doc.contactName}</TableCell>
                    <TableCell className="font-semibold">{doc.amount}</TableCell>
                    <TableCell>{doc.issuedAt}</TableCell>
                    <TableCell>{doc.dueAt}</TableCell>
                    <TableCell>
                      <Badge variant={
                        doc.status === "paid" ? "success" :
                        doc.status === "overdue" ? "destructive" :
                        doc.status === "sent" ? "default" :
                        "warning"
                      }>
                        {doc.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Send className="h-4 w-4" />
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
