export interface User {
  id: string
  name?: string | null
  email: string
  emailVerified?: Date | null
  image?: string | null
  createdAt: Date
  updatedAt: Date
}

export interface Team {
  id: string
  name: string
  slug: string
  ownerId: string
  createdAt: Date
  updatedAt: Date
}

export interface TeamMember {
  id: string
  userId: string
  teamId: string
  role: "owner" | "admin" | "member"
  createdAt: Date
  user: User
}

export interface Subscription {
  id: string
  userId: string
  status: "active" | "canceled" | "past_due" | "incomplete"
  plan: "free" | "starter" | "pro"
  priceId?: string
  stripeCustomerId?: string
  stripeSubscriptionId?: string
  currentPeriodStart?: Date
  currentPeriodEnd?: Date
  createdAt: Date
  updatedAt: Date
}

export interface ApiKey {
  id: string
  name: string
  key: string
  teamId: string
  lastUsedAt?: Date
  createdAt: Date
  expiresAt?: Date
  revokedAt?: Date
}

export interface Webhook {
  id: string
  url: string
  secret: string
  events: string[]
  active: boolean
  teamId: string
  createdAt: Date
  updatedAt: Date
}
