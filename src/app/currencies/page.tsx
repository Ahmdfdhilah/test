"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Trash2, DollarSign } from "lucide-react"
import Link from "next/link"

const currencies = [
  { id: 1, name: "US Dollar", code: "USD", symbol: "$", rate: 1.0000, precision: 2, enabled: true },
  { id: 2, name: "Euro", code: "EUR", symbol: "€", rate: 0.9234, precision: 2, enabled: true },
  { id: 3, name: "British Pound", code: "GBP", symbol: "£", rate: 0.7891, precision: 2, enabled: true },
  { id: 4, name: "Indonesian Rupiah", code: "IDR", symbol: "Rp", rate: 15678.0000, precision: 0, enabled: true },
]

export default function CurrenciesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Currencies</h1>
            <p className="text-muted-foreground">
              Manage currency exchange rates
            </p>
          </div>
          <Link href="/currencies/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Currency
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Currencies</CardTitle>
            <CardDescription>
              View and manage currency exchange rates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search currencies..."
                  className="pl-8"
                />
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Symbol</TableHead>
                  <TableHead>Exchange Rate</TableHead>
                  <TableHead>Precision</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currencies.map((currency) => (
                  <TableRow key={currency.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        {currency.name}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{currency.code}</Badge>
                    </TableCell>
                    <TableCell className="text-lg">{currency.symbol}</TableCell>
                    <TableCell>{currency.rate.toFixed(4)}</TableCell>
                    <TableCell>{currency.precision}</TableCell>
                    <TableCell>
                      <Badge variant={currency.enabled ? "success" : "destructive"}>
                        {currency.enabled ? "Active" : "Inactive"}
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
