"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewCompanyPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/companies">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Add New Company</h1>
            <p className="text-muted-foreground">
              Create a new company in the system
            </p>
          </div>
        </div>

        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
            <CardDescription>
              Enter the details for the new company
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="domain">Domain</Label>
                <Input
                  id="domain"
                  placeholder="example.com"
                  type="text"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="enabled">Status</Label>
                <Select id="enabled" defaultValue="1">
                  <option value="1">Active</option>
                  <option value="0">Inactive</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="created_from">Created From</Label>
                <Input
                  id="created_from"
                  placeholder="Web, API, etc."
                  type="text"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit">
                  Create Company
                </Button>
                <Link href="/companies">
                  <Button variant="outline" type="button">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
