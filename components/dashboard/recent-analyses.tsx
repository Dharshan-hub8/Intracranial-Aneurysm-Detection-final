import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, Download } from "lucide-react"
import Link from "next/link"

const recentAnalyses = [
  {
    id: "AN-2024-001",
    patientId: "P-12345",
    date: "2024-01-15",
    status: "completed",
    result: "Aneurysm Detected",
    confidence: 94.2,
    riskLevel: "high",
  },
  {
    id: "AN-2024-002",
    patientId: "P-12346",
    date: "2024-01-15",
    status: "completed",
    result: "No Aneurysm",
    confidence: 98.7,
    riskLevel: "low",
  },
  {
    id: "AN-2024-003",
    patientId: "P-12347",
    date: "2024-01-14",
    status: "processing",
    result: "Processing...",
    confidence: 0,
    riskLevel: "pending",
  },
  {
    id: "AN-2024-004",
    patientId: "P-12348",
    date: "2024-01-14",
    status: "completed",
    result: "Possible Aneurysm",
    confidence: 76.3,
    riskLevel: "medium",
  },
]

export function RecentAnalyses() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Recent Analyses</CardTitle>
        <CardDescription>Your latest image analysis results</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentAnalyses.map((analysis) => (
          <div key={analysis.id} className="flex items-center justify-between p-4 border rounded-lg">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-sm">{analysis.id}</span>
                <Badge
                  variant={
                    analysis.riskLevel === "high"
                      ? "destructive"
                      : analysis.riskLevel === "medium"
                        ? "secondary"
                        : analysis.riskLevel === "low"
                          ? "default"
                          : "outline"
                  }
                  className="text-xs"
                >
                  {analysis.riskLevel}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground">Patient: {analysis.patientId}</div>
              <div className="text-sm font-medium">{analysis.result}</div>
              {analysis.confidence > 0 && (
                <div className="text-xs text-muted-foreground">Confidence: {analysis.confidence}%</div>
              )}
            </div>
            <div className="flex space-x-2">
              <Link href={`/analysis/${analysis.id}`}>
                <Button size="sm" variant="outline">
                  <Eye className="h-4 w-4" />
                </Button>
              </Link>
              {analysis.status === "completed" && (
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        ))}
        <Link href="/reports">
          <Button variant="outline" className="w-full bg-transparent">
            View All Reports
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
