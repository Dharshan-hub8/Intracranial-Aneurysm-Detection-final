import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { RecentAnalyses } from "@/components/dashboard/recent-analyses"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { AnalysisChart } from "@/components/dashboard/analysis-chart"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-8">
            <DashboardStats />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <QuickActions />
                <AnalysisChart />
              </div>
              <div className="space-y-8">
                <RecentAnalyses />
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
