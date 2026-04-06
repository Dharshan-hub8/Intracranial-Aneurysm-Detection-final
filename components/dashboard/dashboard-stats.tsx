import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, FileImage, Clock, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Total Analyses",
    value: "1,247",
    change: "+12%",
    changeType: "positive" as const,
    icon: Brain,
  },
  {
    title: "Images Processed",
    value: "3,891",
    change: "+8%",
    changeType: "positive" as const,
    icon: FileImage,
  },
  {
    title: "Avg. Processing Time",
    value: "23s",
    change: "-15%",
    changeType: "positive" as const,
    icon: Clock,
  },
  {
    title: "Detection Accuracy",
    value: "99.2%",
    change: "+0.3%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              <span
                className={`inline-flex items-center ${
                  stat.changeType === "positive" ? "text-green-600" : "text-red-600"
                }`}
              >
                {stat.change}
              </span>{" "}
              from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
