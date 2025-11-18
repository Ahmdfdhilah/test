"use client"

import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Search, Shield } from "lucide-react"

const logs = [
  { id: 1, ip: "192.168.1.100", level: "high", middleware: "auth", url: "/admin/login", user: null, createdAt: "2024-01-15 14:30:25" },
  { id: 2, ip: "10.0.0.50", level: "medium", middleware: "api", url: "/api/users", user: "john@example.com", createdAt: "2024-01-15 14:25:10" },
  { id: 3, ip: "172.16.0.1", level: "high", middleware: "auth", url: "/admin/settings", user: null, createdAt: "2024-01-15 14:20:45" },
  { id: 4, ip: "203.0.113.45", level: "critical", middleware: "sql-injection", url: "/api/documents?id=1' OR '1'='1", user: null, createdAt: "2024-01-15 14:15:30" },
  { id: 5, ip: "198.51.100.23", level: "low", middleware: "rate-limit", url: "/api/contacts", user: "jane@example.com", createdAt: "2024-01-15 14:10:15" },
]

export default function FirewallLogsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Firewall Logs</h1>
          <p className="text-muted-foreground">
            Monitor security events and threats
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Events
              </CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{logs.length}</div>
              <p className="text-xs text-muted-foreground">
                Last 24 hours
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Critical
              </CardTitle>
              <Shield className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                {logs.filter(log => log.level === "critical").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Requires attention
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                High
              </CardTitle>
              <Shield className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-500">
                {logs.filter(log => log.level === "high").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Suspicious activity
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Medium/Low
              </CardTitle>
              <Shield className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">
                {logs.filter(log => log.level === "medium" || log.level === "low").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Normal activity
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Security Logs</CardTitle>
            <CardDescription>
              Recent security events and threats
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search logs..."
                  className="pl-8"
                />
              </div>
              <Select defaultValue="all" className="w-[180px]">
                <option value="all">All Levels</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Middleware</TableHead>
                  <TableHead>URL</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono">{log.ip}</TableCell>
                    <TableCell>
                      <Badge variant={
                        log.level === "critical" ? "destructive" :
                        log.level === "high" ? "destructive" :
                        log.level === "medium" ? "warning" :
                        "secondary"
                      }>
                        {log.level}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded">{log.middleware}</code>
                    </TableCell>
                    <TableCell className="max-w-xs truncate font-mono text-xs">{log.url}</TableCell>
                    <TableCell>{log.user || <span className="text-muted-foreground">-</span>}</TableCell>
                    <TableCell className="text-sm">{log.createdAt}</TableCell>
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
