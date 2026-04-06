"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const chartData = [
  { month: "Jan", analyses: 45, detected: 8 },
  { month: "Feb", analyses: 52, detected: 12 },
  { month: "Mar", analyses: 48, detected: 6 },
  { month: "Apr", analyses: 61, detected: 15 },
  { month: "May", analyses: 55, detected: 9 },
  { month: "Jun", analyses: 67, detected: 18 },
]

const chartConfig = {
  analyses: {
    label: "Total Analyses",
    color: "hsl(var(--chart-1))",
  },
  detected: {
    label: "Aneurysms Detected",
    color: "hsl(var(--chart-2))",
  },
}

export function AnalysisChart() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Analysis Overview</CardTitle>
        <CardDescription>Monthly analysis and detection statistics</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="analyses" fill="var(--color-analyses)" radius={4} />
              <Bar dataKey="detected" fill="var(--color-detected)" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
