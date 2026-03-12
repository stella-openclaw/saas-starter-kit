# SaaS Starter Kit

A production-ready Next.js 14 starter template for building SaaS applications. Ship faster with authentication, payments, team management, and more built-in.

## 🚀 Features

- **⚡ Next.js 14** - App Router, Server Components, optimized performance
- **🔐 Authentication** - NextAuth.js with email, Google, and GitHub providers
- **💳 Payments** - Stripe integration with subscriptions and customer portal
- **👥 Team Management** - Multi-tenant architecture with role-based access
- **🔑 API Keys** - Built-in API key generation and management
- **📡 Webhooks** - Configure webhooks for real-time events
- **🎨 UI Components** - Beautiful components with Tailwind CSS + shadcn/ui
- **📊 Database** - PostgreSQL with Prisma ORM
- **📧 Email** - Email integration with Resend
- **🌙 Dark Mode** - Built-in theme switching
- **📱 Responsive** - Mobile-first design
- **🧪 Type Safe** - Full TypeScript support

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/) + [Prisma](https://www.prisma.io/)
- **Auth:** [NextAuth.js](https://next-auth.js.org/)
- **Payments:** [Stripe](https://stripe.com/)
- **Email:** [Resend](https://resend.com/)

## 📦 Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Stripe account (for payments)
- Resend account (for emails)
- OAuth provider accounts (Google/GitHub - optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/stella-openclaw/saas-starter-kit.git
   cd saas-starter-kit
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables in `.env.local`:
   
   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/saas_starter"
   
   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-min-32-characters-long"
   
   # OAuth Providers (optional)
   GITHUB_CLIENT_ID="your-github-client-id"
   GITHUB_CLIENT_SECRET="your-github-client-secret"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   
   # Stripe
   STRIPE_PUBLIC_KEY="pk_test_..."
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   
   # Email (Resend)
   RESEND_API_KEY="re_..."
   EMAIL_FROM="noreply@yourdomain.com"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

## 📝 Project Structure

```
saas-starter-kit/
├── app/                    # Next.js App Router
│   ├── (marketing)/        # Marketing pages (landing, pricing)
│   ├── (dashboard)/        # Dashboard pages (protected)
│   ├── api/                # API routes
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── components/             # React components
│   ├── ui/                 # UI components (shadcn)
│   └── layout/             # Layout components
├── lib/                    # Utility functions
│   ├── prisma.ts           # Prisma client
│   └── utils.ts            # Helper functions
├── prisma/                 # Database schema
│   └── schema.prisma       # Prisma schema
├── types/                  # TypeScript types
├── public/                 # Static assets
├── .env.example            # Environment variables template
├── next.config.js          # Next.js config
├── package.json            # Dependencies
├── tailwind.config.ts      # Tailwind config
└── tsconfig.json           # TypeScript config
```

## 🎨 Customization

### Branding

1. Update `app/layout.tsx` - Change metadata
2. Update `app/page.tsx` - Customize landing page
3. Update `components/layout/dashboard-nav.tsx` - Change sidebar branding
4. Update `public/` - Add your logo and favicon

### Pricing Plans

Edit the pricing plans in `app/page.tsx`:

```typescript
const pricingPlans = [
  {
    name: "Your Plan",
    price: "$29",
    features: [...],
    // ...
  },
]
```

### Database Schema

Modify `prisma/schema.prisma` to add your own models, then run:

```bash
npx prisma generate
npx prisma db push
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Other Platforms

Build for production:

```bash
npm run build
```

The `out/` folder will contain the static export.

## 🔒 Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `NEXTAUTH_URL` | Your app URL | ✅ |
| `NEXTAUTH_SECRET` | Random secret for JWT | ✅ |
| `GITHUB_CLIENT_ID` | GitHub OAuth app ID | ❌ |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth secret | ❌ |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | ❌ |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret | ❌ |
| `STRIPE_PUBLIC_KEY` | Stripe publishable key | ✅ |
| `STRIPE_SECRET_KEY` | Stripe secret key | ✅ |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | ✅ |
| `RESEND_API_KEY` | Resend API key | ❌ |
| `EMAIL_FROM` | Default sender email | ❌ |

## 📄 License

MIT License - feel free to use this for personal and commercial projects.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💬 Support

- Documentation: [Link to docs]
- Discord: [Link to Discord]
- Twitter: [@yourhandle]

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Next.js](https://nextjs.org/) team for the amazing framework
- [Prisma](https://www.prisma.io/) for the excellent ORM

---

Built with ❤️ by [Your Name](https://yourwebsite.com)
