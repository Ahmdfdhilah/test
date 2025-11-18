# TestERP - Enterprise Resource Planning System

A modern, full-featured ERP system prototype built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

### Core Modules

- **Dashboard** - Overview of business metrics and KPIs
- **Companies** - Multi-company management
- **Users** - User account management with role-based access
- **Contacts** - Manage customers, vendors, and employees
- **Documents** - Invoices, bills, and recurring documents
- **Banking** - Bank accounts and reconciliation
- **Transactions** - Income, expenses, and transfers
- **Items** - Product and service inventory management
- **Categories** - Organize income, expenses, and items
- **Currencies** - Multi-currency support with exchange rates
- **Taxes** - Tax rate management
- **Settings** - System-wide configuration
- **Reports** - Financial and business reports
- **Roles & Permissions** - Access control management
- **Email Templates** - Customizable email notifications
- **Modules** - Extensible module system
- **Security** - Firewall and security monitoring

### Authentication

- Login page
- Registration page
- Password recovery (structure ready)

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui components
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd test
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

The app will redirect to the dashboard. You can access the login page at `/auth/login`.

## Project Structure

```
src/
├── app/                      # Next.js app directory
│   ├── accounts/            # Bank accounts module
│   ├── auth/                # Authentication pages
│   │   ├── login/          # Login page
│   │   └── register/       # Registration page
│   ├── categories/          # Categories management
│   ├── companies/           # Companies management
│   ├── contacts/            # Contacts (customers/vendors)
│   ├── currencies/          # Currency management
│   ├── dashboard/           # Main dashboard
│   ├── documents/           # Invoices and bills
│   ├── email-templates/     # Email template management
│   ├── items/               # Items and inventory
│   ├── modules/             # Module management
│   ├── reports/             # Financial reports
│   ├── roles/               # Roles and permissions
│   ├── security/            # Security and firewall
│   │   ├── firewall-ips/   # IP blocking management
│   │   └── firewall-logs/  # Security logs
│   ├── settings/            # System settings
│   ├── taxes/               # Tax management
│   ├── transactions/        # Transactions
│   └── users/               # User management
├── components/              # React components
│   ├── ui/                  # UI components (shadcn)
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── table.tsx
│   │   └── textarea.tsx
│   ├── app-layout.tsx       # Main app layout
│   ├── header.tsx           # Header component
│   └── sidebar.tsx          # Sidebar navigation
└── lib/                     # Utility functions
    └── utils.ts             # Utility helpers
```

## Features by Module

### Dashboard
- Revenue overview
- Active customers count
- Pending invoices
- Product statistics
- Recent transactions
- Recent invoices with status

### Documents (Invoices/Bills)
- Create invoices and bills
- Multiple line items
- Tax calculations
- Discount management
- Document numbering
- Multiple statuses (draft, sent, paid, overdue)
- Export and send functionality

### Banking & Transactions
- Multiple bank accounts
- Income and expense tracking
- Bank transfers
- Account reconciliation
- Transaction categorization

### Contacts
- Customer management
- Vendor management
- Employee records
- Contact persons
- Multi-currency support per contact

### Security
- Firewall IP blocking
- Security event logging
- Threat level monitoring
- Attack pattern detection

## Database Schema

This prototype is based on a comprehensive database schema including:

- Companies & Users with multi-tenancy support
- Contacts (Customers, Vendors, Employees)
- Documents (Invoices, Bills, Recurring)
- Banking & Transactions
- Items & Inventory
- Categories, Currencies, Taxes
- Roles & Permissions
- Email Templates
- Modules & Extensions
- Security & Firewall
- Media Management
- Notifications
- Jobs & Queue

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Modules

1. Create a new directory in `src/app/`
2. Add `page.tsx` for the main view
3. Add additional pages as needed (e.g., `new/page.tsx` for forms)
4. Update sidebar navigation in `src/components/sidebar.tsx`

## UI Components

The project uses shadcn/ui components including:

- Button
- Card
- Input
- Label
- Select
- Textarea
- Table
- Badge
- And more...

## Customization

### Colors

Modify color scheme in `src/app/globals.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96.1%;
  /* ... other color variables */
}
```

### Layout

Customize the layout by editing:
- `src/components/app-layout.tsx` - Main layout wrapper
- `src/components/sidebar.tsx` - Sidebar navigation
- `src/components/header.tsx` - Header bar

## Screenshots

The prototype includes:
- ✅ Comprehensive dashboard with widgets
- ✅ Full CRUD interfaces for all modules
- ✅ Professional table views with search and filters
- ✅ Detailed forms with validation-ready inputs
- ✅ Responsive sidebar navigation
- ✅ Clean authentication pages
- ✅ Consistent UI/UX across all pages

## Roadmap

### Backend Integration
- [ ] Connect to MySQL database
- [ ] Implement REST or GraphQL API
- [ ] Add authentication middleware
- [ ] Setup database migrations

### Features
- [ ] Real-time data updates
- [ ] Advanced reporting with charts (Chart.js/Recharts)
- [ ] PDF generation for documents
- [ ] Email sending functionality
- [ ] File upload and attachment
- [ ] Advanced search and filtering
- [ ] Export to Excel/CSV
- [ ] Multi-language support (i18n)
- [ ] Dark mode toggle
- [ ] Mobile responsive improvements

### Quality
- [ ] Form validation with Zod/Yup
- [ ] State management (Zustand/Redux)
- [ ] Error handling and logging
- [ ] Unit and integration tests
- [ ] E2E tests with Playwright
- [ ] API documentation

### DevOps
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Production deployment
- [ ] Monitoring and analytics

## Contributing

This is a prototype project. For production use, please consider:

1. Implementing proper authentication and authorization
2. Connecting to a real database with proper migrations
3. Adding comprehensive form validation
4. Implementing state management
5. Adding error handling and user feedback
6. Writing tests for critical functionality
7. Setting up CI/CD pipeline
8. Adding proper logging and monitoring

## License

This is a prototype/demo project for TestERP system.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
