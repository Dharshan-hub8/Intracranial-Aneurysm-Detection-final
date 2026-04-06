"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Mail, Smartphone, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function NotificationSettings() {
  const [isLoading, setIsLoading] = useState(false)
  const [notifications, setNotifications] = useState({
    email: {
      analysisComplete: true,
      weeklyReport: true,
      securityAlerts: true,
      productUpdates: false,
    },
    push: {
      analysisComplete: true,
      criticalFindings: true,
      systemMaintenance: true,
    },
    frequency: "immediate",
    quietHours: true,
  })
  const { toast } = useToast()

  const handleSave = async () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Notifications Updated",
        description: "Your notification preferences have been saved.",
      })
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="h-5 w-5" />
            <span>Email Notifications</span>
          </CardTitle>
          <CardDescription>Choose what email notifications you'd like to receive</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Analysis Complete</Label>
              <p className="text-sm text-muted-foreground">Get notified when your AI analysis is finished</p>
            </div>
            <Switch
              checked={notifications.email.analysisComplete}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({
                  ...prev,
                  email: { ...prev.email, analysisComplete: checked },
                }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Weekly Reports</Label>
              <p className="text-sm text-muted-foreground">Receive weekly summaries of your activity</p>
            </div>
            <Switch
              checked={notifications.email.weeklyReport}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({
                  ...prev,
                  email: { ...prev.email, weeklyReport: checked },
                }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Security Alerts</Label>
              <p className="text-sm text-muted-foreground">Important security and account notifications</p>
            </div>
            <Switch
              checked={notifications.email.securityAlerts}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({
                  ...prev,
                  email: { ...prev.email, securityAlerts: checked },
                }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Product Updates</Label>
              <p className="text-sm text-muted-foreground">News about new features and improvements</p>
            </div>
            <Switch
              checked={notifications.email.productUpdates}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({
                  ...prev,
                  email: { ...prev.email, productUpdates: checked },
                }))
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Smartphone className="h-5 w-5" />
            <span>Push Notifications</span>
          </CardTitle>
          <CardDescription>Manage your mobile and desktop push notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Analysis Complete</Label>
              <p className="text-sm text-muted-foreground">Instant notification when analysis finishes</p>
            </div>
            <Switch
              checked={notifications.push.analysisComplete}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({
                  ...prev,
                  push: { ...prev.push, analysisComplete: checked },
                }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Critical Findings</Label>
              <p className="text-sm text-muted-foreground">Urgent alerts for high-risk detections</p>
            </div>
            <Switch
              checked={notifications.push.criticalFindings}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({
                  ...prev,
                  push: { ...prev.push, criticalFindings: checked },
                }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>System Maintenance</Label>
              <p className="text-sm text-muted-foreground">Notifications about scheduled maintenance</p>
            </div>
            <Switch
              checked={notifications.push.systemMaintenance}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({
                  ...prev,
                  push: { ...prev.push, systemMaintenance: checked },
                }))
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Notification Preferences</span>
          </CardTitle>
          <CardDescription>Configure how and when you receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Notification Frequency</Label>
            <Select
              value={notifications.frequency}
              onValueChange={(value) => setNotifications((prev) => ({ ...prev, frequency: value }))}
            >
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Immediate</SelectItem>
                <SelectItem value="hourly">Hourly Digest</SelectItem>
                <SelectItem value="daily">Daily Digest</SelectItem>
                <SelectItem value="weekly">Weekly Digest</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Quiet Hours</Label>
              <p className="text-sm text-muted-foreground">Pause non-urgent notifications from 10 PM to 8 AM</p>
            </div>
            <Switch
              checked={notifications.quietHours}
              onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, quietHours: checked }))}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="bg-secondary hover:bg-secondary/90" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            "Save Preferences"
          )}
        </Button>
      </div>
    </div>
  )
}
