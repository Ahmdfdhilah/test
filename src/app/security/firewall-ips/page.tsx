"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Trash2, Lock, Unlock } from "lucide-react"
import Link from "next/link"

const firewallIps = [
  { id: 1, ip: "192.168.1.100", blocked: true, attempts: 15, lastSeen: "2024-01-15 14:30", createdAt: "2024-01-15" },
  { id: 2, ip: "10.0.0.50", blocked: false, attempts: 3, lastSeen: "2024-01-15 12:20", createdAt: "2024-01-14" },
  { id: 3, ip: "172.16.0.1", blocked: true, attempts: 25, lastSeen: "2024-01-15 10:15", createdAt: "2024-01-13" },
  { id: 4, ip: "203.0.113.45", blocked: true, attempts: 50, lastSeen: "2024-01-14 18:45", createdAt: "2024-01-12" },
]

export default function FirewallIpsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Firewall IPs</h1>
            <p className="text-muted-foreground">
              Manage blocked and allowed IP addresses
            </p>
          </div>
          <Link href="/security/firewall-ips/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add IP
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total IPs
              </CardTitle>
              <Lock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{firewallIps.length}</div>
              <p className="text-xs text-muted-foreground">
                Monitored addresses
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Blocked IPs
              </CardTitle>
              <Lock className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                {firewallIps.filter(ip => ip.blocked).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently blocked
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All IP Addresses</CardTitle>
            <CardDescription>
              View and manage firewall IP addresses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search IP addresses..."
                  className="pl-8"
                />
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Failed Attempts</TableHead>
                  <TableHead>Last Seen</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {firewallIps.map((ip) => (
                  <TableRow key={ip.id}>
                    <TableCell className="font-mono font-medium">{ip.ip}</TableCell>
                    <TableCell>
                      <Badge variant={ip.blocked ? "destructive" : "success"}>
                        {ip.blocked ? (
                          <span className="flex items-center gap-1">
                            <Lock className="h-3 w-3" />
                            Blocked
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Unlock className="h-3 w-3" />
                            Allowed
                          </span>
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={ip.attempts > 10 ? "destructive" : "warning"}>
                        {ip.attempts} attempts
                      </Badge>
                    </TableCell>
                    <TableCell>{ip.lastSeen}</TableCell>
                    <TableCell>{ip.createdAt}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          {ip.blocked ? "Unblock" : "Block"}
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
