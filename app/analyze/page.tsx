import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { FileUploadSection } from "@/components/analysis/file-upload-section"
import { AnalysisResults } from "@/components/analysis/analysis-results"

export default function AnalyzePage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-foreground mb-4">AI Analysis</h1>
              <p className="text-lg text-muted-foreground">
                Upload medical images for intracranial aneurysm detection and analysis
              </p>
            </div>
            <FileUploadSection />
            <AnalysisResults />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
