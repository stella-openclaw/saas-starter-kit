import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { DashboardNav } from "@/components/layout/dashboard-nav"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Dashboard - SaaS Starter Kit",
  description: "Manage your SaaS application",
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  return (
    <div className={`${inter.className} flex min-h-screen`}>
      <DashboardNav user={session.user} />
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  )
}
