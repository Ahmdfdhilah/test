"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Trash2, Receipt } from "lucide-react"
import Link from "next/link"

const taxes = [
  { id: 1, name: "VAT 10%", rate: 10.00, type: "normal", enabled: true, itemsCount: 25 },
  { id: 2, name: "VAT 20%", rate: 20.00, type: "normal", enabled: true, itemsCount: 15 },
  { id: 3, name: "Sales Tax", rate: 8.50, type: "normal", enabled: true, itemsCount: 30 },
  { id: 4, name: "Service Tax", rate: 5.00, type: "normal", enabled: true, itemsCount: 12 },
  { id: 5, name: "Luxury Tax", rate: 15.00, type: "compound", enabled: true, itemsCount: 5 },
]

export default function TaxesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Taxes</h1>
            <p className="text-muted-foreground">
              Manage tax rates and types
            </p>
          </div>
          <Link href="/taxes/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Tax
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Taxes</CardTitle>
            <CardDescription>
              View and manage all tax rates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search taxes..."
                  className="pl-8"
                />
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Items Using</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {taxes.map((tax) => (
                  <TableRow key={tax.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Receipt className="h-4 w-4 text-muted-foreground" />
                        {tax.name}
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold">{tax.rate}%</TableCell>
                    <TableCell>
                      <Badge variant={tax.type === "normal" ? "default" : "secondary"}>
                        {tax.type}
                      </Badge>
                    </TableCell>
                    <TableCell>{tax.itemsCount} items</TableCell>
                    <TableCell>
                      <Badge variant={tax.enabled ? "success" : "destructive"}>
                        {tax.enabled ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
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
