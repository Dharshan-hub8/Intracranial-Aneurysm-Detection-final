import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Award, Clock, TrendingUp } from "lucide-react"

const stats = [
  {
    label: "Member Since",
    value: "Jan 2023",
    icon: Calendar,
  },
  {
    label: "Total Analyses",
    value: "1,247",
    icon: TrendingUp,
  },
  {
    label: "Avg. Processing Time",
    value: "23s",
    icon: Clock,
  },
  {
    label: "Accuracy Rate",
    value: "99.2%",
    icon: Award,
  },
]

const achievements = [
  {
    title: "Early Adopter",
    description: "One of the first 100 users",
    earned: "2023-01-15",
  },
  {
    title: "Power User",
    description: "Completed 1000+ analyses",
    earned: "2023-11-20",
  },
  {
    title: "Accuracy Expert",
    description: "Maintained 99%+ accuracy",
    earned: "2023-12-01",
  },
]

export function ProfileStats() {
  return (
    <div className="space-y-6">
      {/* Statistics */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Account Statistics</CardTitle>
          <CardDescription>Your usage and performance metrics</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10">
                  <stat.icon className="h-4 w-4 text-secondary" />
                </div>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
              <span className="font-medium text-foreground">{stat.value}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
          <CardDescription>Your milestones and accomplishments</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {achievements.map((achievement, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xs font-bold">
                <Award className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground">{achievement.title}</p>
                  <Badge variant="secondary" className="text-xs">
                    Earned
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{achievement.description}</p>
                <p className="text-xs text-muted-foreground mt-1">Earned on {achievement.earned}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Account Status */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Account Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Plan</span>
            <Badge className="bg-secondary">Professional</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
            <Badge variant="default" className="bg-green-500">
              Active
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Verification</span>
            <Badge variant="default" className="bg-blue-500">
              Verified
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
