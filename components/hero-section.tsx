import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Brain, Shield, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-purple-50 py-20 sm:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/medical-brain-scan-pattern.jpg')] opacity-5 bg-cover bg-center" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center rounded-full border border-purple-200 bg-white px-4 py-2 text-sm font-medium">
            <Shield className="mr-2 h-4 w-4 text-purple-600" />
            <span className="text-slate-900">FDA-Compliant AI Technology</span>
          </div>

          {/* Main Heading */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            <span className="text-balance">
              Advanced AI for{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Intracranial Aneurysm
              </span>{" "}
              Detection
            </span>
          </h1>

          <p className="mb-10 text-lg text-slate-600 sm:text-xl lg:text-2xl max-w-3xl mx-auto text-balance">
            Revolutionizing medical imaging with CNN-based deep learning technology. Achieve 99.2% accuracy in aneurysm
            detection and reduce diagnostic time by 75%.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/dashboard">
              <Button
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white text-lg px-8 py-6 shadow-lg"
                style={{ backgroundColor: "#7c3aed", color: "#ffffff" }}
              >
                Start Analysis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 border-2 border-purple-600 text-purple-700 hover:bg-purple-50 bg-white"
              >
                View Demo
              </Button>
            </Link>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                <Brain className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">AI-Powered</h3>
              <p className="text-sm text-slate-600">Advanced CNN architecture trained on 50,000+ medical images</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                <Zap className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">Lightning Fast</h3>
              <p className="text-sm text-slate-600">Get results in under 30 seconds with real-time processing</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">HIPAA Compliant</h3>
              <p className="text-sm text-slate-600">Enterprise-grade security with full medical data protection</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
