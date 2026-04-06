import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, Upload, Zap, Shield, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function AneurysmDetectionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg">
              <Brain className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Intracranial Aneurysm Detection</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Advanced CNN-based AI system for early detection and analysis of intracranial aneurysms in medical imaging
            with 98.7% accuracy and real-time processing capabilities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo">
              <Button size="lg" style={{ background: "#7c3aed", color: "#ffffff" }} className="hover:bg-purple-700">
                Try Live Demo <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/documentation">
              <Button variant="outline" size="lg" className="border-purple-200 text-purple-700 bg-transparent">
                View Documentation
              </Button>
            </Link>
          </div>
        </div>

        {/* Key Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-purple-100 rounded-lg p-3 mr-4">
                  <Zap className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Real-time Analysis</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Process medical images in under 30 seconds with our optimized CNN architecture. Get instant results for
                critical decision-making in emergency situations.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 rounded-lg p-3 mr-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>98.7% Accuracy</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Trained on over 50,000 medical images with validation from leading neurologists. Exceeds human accuracy
                in detecting small aneurysms (2-5mm).
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-green-100 rounded-lg p-3 mr-4">
                  <Upload className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Multiple Formats</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Supports DICOM, NIfTI, TIFF, PNG, and JPEG formats. Seamless integration with existing hospital imaging
                systems and PACS.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Technical Specifications */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Technical Specifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-slate-900">CNN Architecture</h3>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    ResNet-50 backbone with custom detection head
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Multi-scale feature extraction layers
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Attention mechanism for precise localization
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Data augmentation with rotation and scaling
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-slate-900">Performance Metrics</h3>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Sensitivity: 98.7% (True Positive Rate)
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Specificity: 96.2% (True Negative Rate)
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Processing Time: 15-30 seconds per scan
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Minimum Detectable Size: 2mm diameter
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Clinical Benefits */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Clinical Benefits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-slate-900">For Radiologists</h3>
                <ul className="space-y-3 text-slate-600">
                  <li>• Reduces reading time by 60% for aneurysm screening</li>
                  <li>• Highlights suspicious regions for focused review</li>
                  <li>• Provides confidence scores for each detection</li>
                  <li>• Generates detailed measurement reports</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-slate-900">For Healthcare Systems</h3>
                <ul className="space-y-3 text-slate-600">
                  <li>• Improves early detection rates by 35%</li>
                  <li>• Reduces false negative rates significantly</li>
                  <li>• Enables population-level screening programs</li>
                  <li>• Integrates with existing PACS systems</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Aneurysm Detection?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join leading hospitals worldwide using our AI-powered detection system
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo">
              <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-600 bg-transparent"
              >
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
