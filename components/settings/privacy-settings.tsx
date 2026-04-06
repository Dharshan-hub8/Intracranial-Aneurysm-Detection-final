"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, Download, Trash2, AlertTriangle, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function PrivacySettings() {
  const [isLoading, setIsLoading] = useState(false)
  const [privacy, setPrivacy] = useState({
    dataCollection: true,
    analytics: false,
    profileVisibility: "private",
    dataRetention: "2years",
    shareWithResearch: false,
  })
  const { toast } = useToast()

  const handleSave = async () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Privacy Settings Updated",
        description: "Your privacy preferences have been saved.",
      })
    }, 1000)
  }

  const handleDataExport = () => {
    toast({
      title: "Data Export Requested",
      description: "Your data export will be ready within 24 hours. We'll send you an email when it's available.",
    })
  }

  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" />
            <span>Data Privacy</span>
          </CardTitle>
          <CardDescription>Control how your data is collected and used</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Data Collection</Label>
              <p className="text-sm text-muted-foreground">Allow collection of usage data to improve our services</p>
            </div>
            <Switch
              checked={privacy.dataCollection}
              onCheckedChange={(checked) => setPrivacy((prev) => ({ ...prev, dataCollection: checked }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Analytics</Label>
              <p className="text-sm text-muted-foreground">Help us understand how you use NeuroAI</p>
            </div>
            <Switch
              checked={privacy.analytics}
              onCheckedChange={(checked) => setPrivacy((prev) => ({ ...prev, analytics: checked }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Research Participation</Label>
              <p className="text-sm text-muted-foreground">Share anonymized data to help improve medical AI research</p>
            </div>
            <Switch
              checked={privacy.shareWithResearch}
              onCheckedChange={(checked) => setPrivacy((prev) => ({ ...prev, shareWithResearch: checked }))}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Profile & Visibility</CardTitle>
          <CardDescription>Manage who can see your profile and activity</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Profile Visibility</Label>
            <Select
              value={privacy.profileVisibility}
              onValueChange={(value) => setPrivacy((prev) => ({ ...prev, profileVisibility: value }))}
            >
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="private">Private - Only you can see your profile</SelectItem>
                <SelectItem value="colleagues">Colleagues - Only verified medical professionals</SelectItem>
                <SelectItem value="institution">Institution - Members of your institution</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Data Retention Period</Label>
            <Select
              value={privacy.dataRetention}
              onValueChange={(value) => setPrivacy((prev) => ({ ...prev, dataRetention: value }))}
            >
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1year">1 Year</SelectItem>
                <SelectItem value="2years">2 Years</SelectItem>
                <SelectItem value="5years">5 Years</SelectItem>
                <SelectItem value="indefinite">Indefinite</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">How long we keep your analysis data and results</p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>Export or delete your personal data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-3">
              <Download className="h-5 w-5 text-secondary" />
              <div>
                <p className="font-medium">Export Your Data</p>
                <p className="text-sm text-muted-foreground">Download a copy of all your data</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleDataExport}>
              Request Export
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg border-red-200 bg-red-50">
            <div className="flex items-center space-x-3">
              <Trash2 className="h-5 w-5 text-red-600" />
              <div>
                <p className="font-medium text-red-800">Delete Account</p>
                <p className="text-sm text-red-600">Permanently delete your account and all data</p>
              </div>
            </div>
            <Button variant="destructive">Delete Account</Button>
          </div>

          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
              <div>
                <h5 className="font-medium text-orange-800">HIPAA Compliance Notice</h5>
                <p className="text-sm text-orange-700 mt-1">
                  All medical data is handled in accordance with HIPAA regulations. Patient data is encrypted and stored
                  securely. We never share identifiable patient information without explicit consent.
                </p>
              </div>
            </div>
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
            "Save Privacy Settings"
          )}
        </Button>
      </div>
    </div>
  )
}
