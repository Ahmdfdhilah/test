"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Eye, Mail } from "lucide-react"
import Link from "next/link"

const templates = [
  { id: 1, alias: "invoice_new", name: "New Invoice", subject: "Invoice {{invoice_number}} from {{company_name}}", class: "InvoiceEmail" },
  { id: 2, alias: "invoice_reminder", name: "Invoice Reminder", subject: "Reminder: Invoice {{invoice_number}} is due", class: "InvoiceReminderEmail" },
  { id: 3, alias: "invoice_payment", name: "Payment Received", subject: "Payment received for Invoice {{invoice_number}}", class: "PaymentEmail" },
  { id: 4, alias: "bill_new", name: "New Bill", subject: "Bill {{bill_number}} from {{vendor_name}}", class: "BillEmail" },
  { id: 5, alias: "user_invitation", name: "User Invitation", subject: "You've been invited to {{company_name}}", class: "InvitationEmail" },
]

export default function EmailTemplatesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Email Templates</h1>
            <p className="text-muted-foreground">
              Customize email notifications and messages
            </p>
          </div>
          <Link href="/email-templates/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Template
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Email Templates</CardTitle>
            <CardDescription>
              View and manage email templates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search templates..."
                  className="pl-8"
                />
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Template Name</TableHead>
                  <TableHead>Alias</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {templates.map((template) => (
                  <TableRow key={template.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        {template.name}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{template.alias}</Badge>
                    </TableCell>
                    <TableCell className="max-w-md truncate">{template.subject}</TableCell>
                    <TableCell className="font-mono text-sm">{template.class}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Available Variables</CardTitle>
            <CardDescription>
              Variables you can use in email templates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Company Variables</h4>
                <ul className="space-y-1 text-sm">
                  <li><code className="bg-muted px-2 py-1 rounded">{"{{company_name}}"}</code></li>
                  <li><code className="bg-muted px-2 py-1 rounded">{"{{company_email}}"}</code></li>
                  <li><code className="bg-muted px-2 py-1 rounded">{"{{company_phone}}"}</code></li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Document Variables</h4>
                <ul className="space-y-1 text-sm">
                  <li><code className="bg-muted px-2 py-1 rounded">{"{{invoice_number}}"}</code></li>
                  <li><code className="bg-muted px-2 py-1 rounded">{"{{amount}}"}</code></li>
                  <li><code className="bg-muted px-2 py-1 rounded">{"{{due_date}}"}</code></li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
