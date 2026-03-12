import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ApiKeysPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
        <p className="text-muted-foreground">
          Manage your API keys for programmatic access
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create New API Key</CardTitle>
          <CardDescription>
            Generate a new API key for your applications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="keyName">Key Name</Label>
            <Input id="keyName" placeholder="Production API Key" />
          </div>
          <Button>Generate API Key</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your API Keys</CardTitle>
          <CardDescription>
            Manage your existing API keys
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium">Default Key</p>
                <p className="text-sm text-muted-foreground">Created on Jan 1, 2024</p>
              </div>
              <div className="flex items-center gap-2">
                <code className="rounded bg-muted px-2 py-1 text-xs">
                  sk_live_••••••••••••••••
                </code>
                <Button variant="outline" size="sm">
                  Revoke
                </Button>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            API keys grant full access to your account. Keep them secure.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Documentation</CardTitle>
          <CardDescription>
            Learn how to use the API
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-muted p-4">
            <p className="text-sm font-medium">Base URL</p>
            <code className="text-xs">https://api.yoursaas.com/v1</code>
          </div>
          <div className="rounded-md bg-muted p-4">
            <p className="text-sm font-medium">Authentication</p>
            <code className="text-xs">Authorization: Bearer YOUR_API_KEY</code>
          </div>
          <Button variant="outline">View Full Documentation</Button>
        </CardContent>
      </Card>
    </div>
  )
}
