"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Trash2, Shield } from "lucide-react"
import Link from "next/link"

const roles = [
  { id: 1, name: "admin", displayName: "Administrator", description: "Full system access", usersCount: 3, permissionsCount: 50 },
  { id: 2, name: "manager", displayName: "Manager", description: "Manage operations and reports", usersCount: 8, permissionsCount: 35 },
  { id: 3, name: "accountant", displayName: "Accountant", description: "Manage financial transactions", usersCount: 5, permissionsCount: 25 },
  { id: 4, name: "sales", displayName: "Sales", description: "Manage customers and invoices", usersCount: 12, permissionsCount: 15 },
  { id: 5, name: "viewer", displayName: "Viewer", description: "Read-only access", usersCount: 20, permissionsCount: 10 },
]

const permissions = [
  { id: 1, name: "companies.read", displayName: "View Companies", description: "Can view companies" },
  { id: 2, name: "companies.create", displayName: "Create Companies", description: "Can create companies" },
  { id: 3, name: "companies.update", displayName: "Edit Companies", description: "Can edit companies" },
  { id: 4, name: "companies.delete", displayName: "Delete Companies", description: "Can delete companies" },
  { id: 5, name: "users.read", displayName: "View Users", description: "Can view users" },
  { id: 6, name: "invoices.read", displayName: "View Invoices", description: "Can view invoices" },
  { id: 7, name: "invoices.create", displayName: "Create Invoices", description: "Can create invoices" },
  { id: 8, name: "reports.read", displayName: "View Reports", description: "Can view reports" },
]

export default function RolesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Roles & Permissions</h1>
            <p className="text-muted-foreground">
              Manage user roles and access control
            </p>
          </div>
          <Link href="/roles/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Role
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Roles</CardTitle>
            <CardDescription>
              View and manage user roles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search roles..."
                  className="pl-8"
                />
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Role Name</TableHead>
                  <TableHead>Display Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead>Permissions</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roles.map((role) => (
                  <TableRow key={role.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        {role.name}
                      </div>
                    </TableCell>
                    <TableCell>{role.displayName}</TableCell>
                    <TableCell>{role.description}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{role.usersCount} users</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="default">{role.permissionsCount} permissions</Badge>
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

        <Card>
          <CardHeader>
            <CardTitle>Available Permissions</CardTitle>
            <CardDescription>
              System permissions that can be assigned to roles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Permission Name</TableHead>
                  <TableHead>Display Name</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissions.map((permission) => (
                  <TableRow key={permission.id}>
                    <TableCell className="font-mono text-sm">{permission.name}</TableCell>
                    <TableCell className="font-medium">{permission.displayName}</TableCell>
                    <TableCell>{permission.description}</TableCell>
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
