"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Plus, Search, Edit, Trash2, Eye, Mail, Phone } from "lucide-react"
import Link from "next/link"

const contacts = [
  { id: 1, type: "customer", name: "Acme Corp", email: "contact@acme.com", phone: "+1234567890", city: "New York", country: "USA", enabled: true },
  { id: 2, type: "vendor", name: "Tech Supplies Inc", email: "sales@techsupplies.com", phone: "+1234567891", city: "San Francisco", country: "USA", enabled: true },
  { id: 3, type: "customer", name: "Global Industries", email: "info@global.com", phone: "+1234567892", city: "London", country: "UK", enabled: true },
  { id: 4, type: "employee", name: "John Doe", email: "john@company.com", phone: "+1234567893", city: "Jakarta", country: "Indonesia", enabled: true },
  { id: 5, type: "vendor", name: "Office Solutions", email: "contact@office.com", phone: "+1234567894", city: "Singapore", country: "Singapore", enabled: false },
]

export default function ContactsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Contacts</h1>
            <p className="text-muted-foreground">
              Manage customers, vendors, and employees
            </p>
          </div>
          <Link href="/contacts/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Contact
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Contacts</CardTitle>
            <CardDescription>
              View and manage all contacts in the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search contacts..."
                  className="pl-8"
                />
              </div>
              <Select defaultValue="all" className="w-[180px]">
                <option value="all">All Types</option>
                <option value="customer">Customers</option>
                <option value="vendor">Vendors</option>
                <option value="employee">Employees</option>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.map((contact) => (
                  <TableRow key={contact.id}>
                    <TableCell className="font-medium">{contact.id}</TableCell>
                    <TableCell>
                      <Badge variant={
                        contact.type === "customer" ? "default" :
                        contact.type === "vendor" ? "secondary" :
                        "outline"
                      }>
                        {contact.type}
                      </Badge>
                    </TableCell>
                    <TableCell>{contact.name}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1 text-xs">
                          <Mail className="h-3 w-3" />
                          {contact.email}
                        </div>
                        <div className="flex items-center gap-1 text-xs">
                          <Phone className="h-3 w-3" />
                          {contact.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{contact.city}, {contact.country}</TableCell>
                    <TableCell>
                      <Badge variant={contact.enabled ? "success" : "destructive"}>
                        {contact.enabled ? "Active" : "Inactive"}
                      </Badge>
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
