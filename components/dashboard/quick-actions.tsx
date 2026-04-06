import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileText, Users, Settings } from "lucide-react"
import Link from "next/link"

const actions = [
  {
    title: "New Analysis",
    description: "Upload and analyze medical images",
    icon: Upload,
    href: "/analyze",
    color: "bg-secondary",
  },
  {
    title: "View Reports",
    description: "Access your analysis reports",
    icon: FileText,
    href: "/reports",
    color: "bg-blue-500",
  },
  {
    title: "Team Collaboration",
    description: "Share findings with colleagues",
    icon: Users,
    href: "/team",
    color: "bg-green-500",
  },
  {
    title: "Account Settings",
    description: "Manage your preferences",
    icon: Settings,
    href: "/settings",
    color: "bg-orange-500",
  },
]

export function QuickActions() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common tasks and shortcuts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {actions.map((action, index) => (
            <Link key={index} href={action.href}>
              <Button
                variant="outline"
                className="h-auto p-4 flex flex-col items-start space-y-2 w-full hover:bg-card/50 transition-colors bg-transparent"
              >
                <div className={`p-2 rounded-lg ${action.color} text-white`}>
                  <action.icon className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground">{action.title}</div>
                  <div className="text-sm text-muted-foreground">{action.description}</div>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
