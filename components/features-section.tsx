import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, FileImage, BarChart3, Clock, Shield, Users, Microscope, Download, AlertTriangle } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Advanced CNN Architecture",
    description: "State-of-the-art convolutional neural networks specifically designed for medical imaging analysis.",
  },
  {
    icon: FileImage,
    title: "Multi-Format Support",
    description: "Compatible with DICOM, NIfTI, and standard image formats for seamless integration.",
  },
  {
    icon: BarChart3,
    title: "Detailed Analytics",
    description: "Comprehensive reports with confidence scores, risk assessment, and visual annotations.",
  },
  {
    icon: Clock,
    title: "Real-Time Processing",
    description: "Get instant results with our optimized inference pipeline and cloud computing.",
  },
  {
    icon: Shield,
    title: "Medical Grade Security",
    description: "HIPAA compliant infrastructure with end-to-end encryption and audit trails.",
  },
  {
    icon: Users,
    title: "Collaborative Platform",
    description: "Share findings with your medical team and integrate with existing hospital systems.",
  },
  {
    icon: Microscope,
    title: "Research Tools",
    description: "Advanced tools for medical research with batch processing and statistical analysis.",
  },
  {
    icon: Download,
    title: "Export & Integration",
    description: "Export results to PACS systems and integrate with electronic health records.",
  },
  {
    icon: AlertTriangle,
    title: "Risk Stratification",
    description: "Automated risk assessment with severity grading and treatment recommendations.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 sm:py-32 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            Comprehensive AI-Powered Features
          </h2>
          <p className="text-lg text-muted-foreground text-balance">
            Everything you need for accurate aneurysm detection and analysis in one powerful platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 hover:border-secondary/50 transition-colors duration-300">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 mb-4">
                  <feature.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
