import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Brain, BarChart3, FileText } from "lucide-react"

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "Upload Medical Images",
    description:
      "Securely upload CT or MRI scans in DICOM, NIfTI, or standard image formats. Our platform supports batch uploads for multiple patients.",
  },
  {
    step: "02",
    icon: Brain,
    title: "AI Analysis",
    description:
      "Our advanced CNN model processes your images using deep learning algorithms trained on thousands of medical cases for accurate detection.",
  },
  {
    step: "03",
    icon: BarChart3,
    title: "Results & Analytics",
    description:
      "Receive detailed analysis with confidence scores, risk assessment, and visual annotations highlighting potential aneurysms.",
  },
  {
    step: "04",
    icon: FileText,
    title: "Generate Reports",
    description:
      "Export comprehensive medical reports compatible with PACS systems and electronic health records for seamless workflow integration.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Simple, secure, and efficient workflow designed for medical professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-border z-0">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-secondary rounded-full" />
                </div>
              )}

              <Card className="relative z-10 border-border/50 hover:border-secondary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 relative">
                    <step.icon className="h-8 w-8 text-secondary" />
                    <div className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                      {step.step}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-base leading-relaxed">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
