"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Puzzle, Download, Trash2, Power } from "lucide-react"

const modules = [
  { id: 1, alias: "paypal", name: "PayPal Integration", version: "1.2.0", description: "Accept payments via PayPal", enabled: true, installed: true },
  { id: 2, alias: "stripe", name: "Stripe Payment", version: "2.0.1", description: "Process payments with Stripe", enabled: true, installed: true },
  { id: 3, alias: "inventory", name: "Advanced Inventory", version: "1.5.2", description: "Enhanced inventory management", enabled: true, installed: true },
  { id: 4, alias: "analytics", name: "Analytics Dashboard", version: "1.0.0", description: "Advanced analytics and reporting", enabled: false, installed: true },
  { id: 5, alias: "crm", name: "CRM Module", version: "0.9.5", description: "Customer relationship management", enabled: false, installed: false },
]

export default function ModulesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Modules</h1>
          <p className="text-muted-foreground">
            Manage and extend your ERP with modules
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Installed Modules</CardTitle>
            <CardDescription>
              Modules currently installed in your system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search modules..."
                  className="pl-8"
                />
              </div>
            </div>

            <div className="grid gap-4">
              {modules.filter(m => m.installed).map((module) => (
                <Card key={module.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="p-3 rounded-lg bg-primary/10">
                          <Puzzle className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-lg">{module.name}</h3>
                            <Badge variant="outline">{module.version}</Badge>
                            <Badge variant={module.enabled ? "success" : "secondary"}>
                              {module.enabled ? "Enabled" : "Disabled"}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{module.description}</p>
                          <p className="text-xs text-muted-foreground mt-2">Alias: {module.alias}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant={module.enabled ? "outline" : "default"} size="sm">
                          <Power className="mr-2 h-4 w-4" />
                          {module.enabled ? "Disable" : "Enable"}
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Available Modules</CardTitle>
            <CardDescription>
              Modules available for installation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {modules.filter(m => !m.installed).map((module) => (
                <Card key={module.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="p-3 rounded-lg bg-muted">
                          <Puzzle className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-lg">{module.name}</h3>
                            <Badge variant="outline">{module.version}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{module.description}</p>
                          <p className="text-xs text-muted-foreground mt-2">Alias: {module.alias}</p>
                        </div>
                      </div>
                      <Button size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Install
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
