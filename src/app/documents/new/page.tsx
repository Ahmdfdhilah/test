"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import Link from "next/link"

export default function NewDocumentPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/documents">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Create New Document</h1>
            <p className="text-muted-foreground">
              Create a new invoice or bill
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Document Information</CardTitle>
              <CardDescription>
                Basic information about the document
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Document Type</Label>
                    <Select id="type" defaultValue="invoice">
                      <option value="invoice">Invoice</option>
                      <option value="bill">Bill</option>
                      <option value="invoice-recurring">Recurring Invoice</option>
                      <option value="bill-recurring">Recurring Bill</option>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="document_number">Document Number</Label>
                    <Input
                      id="document_number"
                      placeholder="INV-2024-001"
                      type="text"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="order_number">Order Number</Label>
                    <Input
                      id="order_number"
                      placeholder="Optional"
                      type="text"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact_id">Contact</Label>
                    <Select id="contact_id">
                      <option value="">Select contact...</option>
                      <option value="1">Acme Corp</option>
                      <option value="2">Tech Supplies Inc</option>
                      <option value="3">Global Industries</option>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category_id">Category</Label>
                    <Select id="category_id">
                      <option value="">Select category...</option>
                      <option value="1">Sales</option>
                      <option value="2">Services</option>
                      <option value="3">Products</option>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="issued_at">Issue Date</Label>
                    <Input
                      id="issued_at"
                      type="date"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="due_at">Due Date</Label>
                    <Input
                      id="due_at"
                      type="date"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currency_code">Currency</Label>
                    <Select id="currency_code" defaultValue="USD">
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="GBP">GBP</option>
                      <option value="IDR">IDR</option>
                    </Select>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Items</CardTitle>
                <CardDescription>
                  Add items to the document
                </CardDescription>
              </div>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Tax</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <Input placeholder="Item name" />
                    </TableCell>
                    <TableCell>
                      <Input placeholder="Description" />
                    </TableCell>
                    <TableCell>
                      <Input type="number" placeholder="1" className="w-20" />
                    </TableCell>
                    <TableCell>
                      <Input type="number" placeholder="0.00" className="w-24" />
                    </TableCell>
                    <TableCell>
                      <Select className="w-32">
                        <option value="">No Tax</option>
                        <option value="1">VAT 10%</option>
                        <option value="2">VAT 20%</option>
                      </Select>
                    </TableCell>
                    <TableCell className="font-semibold">$0.00</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>

              <div className="mt-6 flex justify-end">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax:</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Discount:</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-semibold">Total:</span>
                    <span className="font-semibold text-lg">$0.00</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Add any notes..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="footer">Footer</Label>
                <Textarea
                  id="footer"
                  placeholder="Footer text..."
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button type="submit">
              Create Document
            </Button>
            <Button variant="outline">
              Save as Draft
            </Button>
            <Link href="/documents">
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
