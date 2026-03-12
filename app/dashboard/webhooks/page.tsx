import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function WebhooksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Webhooks</h1>
        <p className="text-muted-foreground">
          Configure webhooks to receive real-time event notifications
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create Webhook</CardTitle>
          <CardDescription>
            Add a new webhook endpoint
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">Webhook URL</Label>
            <Input id="url" placeholder="https://your-app.com/webhook" />
          </div>
          <div className="space-y-2">
            <Label>Events</Label>
            <div className="flex flex-wrap gap-2">
              {["user.created", "user.updated", "payment.success", "payment.failed"].map((event) => (
                <label key={event} className="flex items-center gap-2 rounded-md border px-3 py-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">{event}</span>
                </label>
              ))}
            </div>
          </div>
          <Button>Create Webhook</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Webhooks</CardTitle>
          <CardDescription>
            Manage your webhook endpoints
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium">https://example.com/webhook</p>
                <p className="text-sm text-muted-foreground">user.created, payment.success</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>
                <Button variant="outline" size="sm">Delete</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
