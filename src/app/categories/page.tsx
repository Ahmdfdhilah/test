"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Trash2, FolderTree } from "lucide-react"
import Link from "next/link"

const categories = [
  { id: 1, name: "Sales", type: "income", color: "#10B981", enabled: true, itemsCount: 15 },
  { id: 2, name: "Services", type: "income", color: "#3B82F6", enabled: true, itemsCount: 8 },
  { id: 3, name: "Operating Expenses", type: "expense", color: "#EF4444", enabled: true, itemsCount: 25 },
  { id: 4, name: "Cost of Goods", type: "expense", color: "#F59E0B", enabled: true, itemsCount: 12 },
  { id: 5, name: "Electronics", type: "item", color: "#8B5CF6", enabled: true, itemsCount: 45 },
  { id: 6, name: "Furniture", type: "item", color: "#EC4899", enabled: true, itemsCount: 18 },
]

export default function CategoriesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
            <p className="text-muted-foreground">
              Organize income, expenses, and items
            </p>
          </div>
          <Link href="/categories/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Category
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Categories</CardTitle>
            <CardDescription>
              View and manage all categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search categories..."
                  className="pl-8"
                />
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Color</TableHead>
                  <TableHead>Items Count</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <FolderTree className="h-4 w-4" style={{ color: category.color }} />
                        {category.name}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={
                        category.type === "income" ? "success" :
                        category.type === "expense" ? "destructive" :
                        "default"
                      }>
                        {category.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div
                          className="h-4 w-4 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        {category.color}
                      </div>
                    </TableCell>
                    <TableCell>{category.itemsCount}</TableCell>
                    <TableCell>
                      <Badge variant={category.enabled ? "success" : "destructive"}>
                        {category.enabled ? "Active" : "Inactive"}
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
