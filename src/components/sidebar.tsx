"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Building2,
  Users,
  UserCircle,
  FileText,
  Wallet,
  ArrowLeftRight,
  Package,
  FolderTree,
  DollarSign,
  Receipt,
  Settings,
  BarChart3,
  Shield,
  Mail,
  Puzzle,
  Lock,
  ChevronDown,
  ChevronRight
} from "lucide-react"
import { useState } from "react"

interface NavItem {
  title: string
  href?: string
  icon: React.ComponentType<{ className?: string }>
  children?: NavItem[]
}

const navigation: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Companies",
    href: "/companies",
    icon: Building2,
  },
  {
    title: "Users",
    href: "/users",
    icon: Users,
  },
  {
    title: "Contacts",
    icon: UserCircle,
    children: [
      { title: "Customers", href: "/contacts?type=customer", icon: UserCircle },
      { title: "Vendors", href: "/contacts?type=vendor", icon: UserCircle },
      { title: "Employees", href: "/contacts?type=employee", icon: UserCircle },
      { title: "All Contacts", href: "/contacts", icon: UserCircle },
    ],
  },
  {
    title: "Documents",
    icon: FileText,
    children: [
      { title: "Invoices", href: "/documents?type=invoice", icon: FileText },
      { title: "Bills", href: "/documents?type=bill", icon: FileText },
      { title: "Recurring", href: "/documents?type=recurring", icon: FileText },
      { title: "All Documents", href: "/documents", icon: FileText },
    ],
  },
  {
    title: "Banking",
    icon: Wallet,
    children: [
      { title: "Accounts", href: "/accounts", icon: Wallet },
      { title: "Transactions", href: "/transactions", icon: ArrowLeftRight },
      { title: "Transfers", href: "/transactions?type=transfer", icon: ArrowLeftRight },
      { title: "Reconciliations", href: "/accounts/reconciliations", icon: Wallet },
    ],
  },
  {
    title: "Items",
    href: "/items",
    icon: Package,
  },
  {
    title: "Settings",
    icon: Settings,
    children: [
      { title: "Categories", href: "/categories", icon: FolderTree },
      { title: "Currencies", href: "/currencies", icon: DollarSign },
      { title: "Taxes", href: "/taxes", icon: Receipt },
      { title: "General Settings", href: "/settings", icon: Settings },
      { title: "Email Templates", href: "/email-templates", icon: Mail },
    ],
  },
  {
    title: "Reports",
    href: "/reports",
    icon: BarChart3,
  },
  {
    title: "Access Control",
    icon: Shield,
    children: [
      { title: "Roles & Permissions", href: "/roles", icon: Shield },
      { title: "User Permissions", href: "/roles/user-permissions", icon: Shield },
    ],
  },
  {
    title: "Modules",
    href: "/modules",
    icon: Puzzle,
  },
  {
    title: "Security",
    icon: Lock,
    children: [
      { title: "Firewall IPs", href: "/security/firewall-ips", icon: Lock },
      { title: "Firewall Logs", href: "/security/firewall-logs", icon: Lock },
    ],
  },
]

function NavItemComponent({ item, depth = 0 }: { item: NavItem; depth?: number }) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const Icon = item.icon

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex items-center w-full px-3 py-2 text-sm font-medium rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors",
            depth > 0 && "pl-9"
          )}
        >
          <Icon className="mr-3 h-5 w-5" />
          <span className="flex-1 text-left">{item.title}</span>
          {isOpen ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </button>
        {isOpen && (
          <div className="mt-1 space-y-1">
            {item.children.map((child, index) => (
              <NavItemComponent key={index} item={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    )
  }

  const isActive = pathname === item.href

  return (
    <Link
      href={item.href!}
      className={cn(
        "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
        depth > 0 && "pl-9",
        isActive
          ? "bg-primary text-primary-foreground"
          : "hover:bg-accent hover:text-accent-foreground"
      )}
    >
      <Icon className="mr-3 h-5 w-5" />
      {item.title}
    </Link>
  )
}

export function Sidebar() {
  return (
    <div className="flex h-full w-64 flex-col bg-card border-r">
      <div className="flex h-16 items-center border-b px-6">
        <Building2 className="h-6 w-6 text-primary" />
        <span className="ml-2 text-xl font-bold">TestERP</span>
      </div>
      <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
        {navigation.map((item, index) => (
          <NavItemComponent key={index} item={item} />
        ))}
      </nav>
    </div>
  )
}
