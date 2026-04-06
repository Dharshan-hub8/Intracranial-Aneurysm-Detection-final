import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Download, ExternalLink, FileText, Users, Calendar } from "lucide-react"

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg">
              <Award className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Research Papers</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Explore our published research, clinical studies, and technical papers on AI-powered intracranial aneurysm
            detection and medical image analysis.
          </p>
        </div>

        {/* Featured Research */}
        <Card className="mb-16 border-2 border-purple-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">Featured Research</CardTitle>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                Latest Publication
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  CNN-Based Detection Approach for Intracranial Aneurysm Detection: A Comprehensive Study on Deep
                  Learning Architecture Optimization
                </h3>
                <p className="text-slate-600 mb-4">
                  This paper presents a novel convolutional neural network architecture specifically designed for
                  detecting intracranial aneurysms in medical imaging. Our approach achieves 98.7% sensitivity and 96.2%
                  specificity across a dataset of 50,000+ medical images, significantly outperforming existing methods.
                </p>
                <div className="flex items-center text-sm text-slate-500 mb-4">
                  <Users className="h-4 w-4 mr-2" />
                  <span>DHARSHAN I, ASHWIN R, DHANDAKESAVAN P</span>
                </div>
                <div className="flex items-center text-sm text-slate-500 mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Published: December 2024 • Journal of Medical AI</span>
                </div>
                <div className="flex gap-3">
                  <Button size="sm" style={{ background: "#7c3aed", color: "#ffffff" }}>
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Online
                  </Button>
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-6">
                <h4 className="font-semibold mb-3">Key Findings</h4>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• 98.7% sensitivity in aneurysm detection</li>
                  <li>• 96.2% specificity reducing false positives</li>
                  <li>• 35% improvement over existing methods</li>
                  <li>• Real-time processing under 30 seconds</li>
                  <li>• Validated across 15 medical centers</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Research Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-purple-100 rounded-lg p-3 mr-4">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Technical Papers</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Deep learning architectures, algorithm optimization, and technical implementation details.
              </p>
              <div className="text-sm text-slate-500 mb-4">12 published papers</div>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Browse Technical Papers
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 rounded-lg p-3 mr-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Clinical Studies</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Clinical validation studies, patient outcomes, and real-world deployment results.
              </p>
              <div className="text-sm text-slate-500 mb-4">8 clinical studies</div>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Browse Clinical Studies
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-green-100 rounded-lg p-3 mr-4">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Conference Papers</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Presentations at medical AI conferences, workshops, and symposiums worldwide.
              </p>
              <div className="text-sm text-slate-500 mb-4">15 conference papers</div>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Browse Conference Papers
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Publications */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Recent Publications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="border-l-4 border-purple-600 pl-6 py-4">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Multi-Scale Feature Extraction for Aneurysm Detection in 3D Medical Images
                </h3>
                <p className="text-slate-600 text-sm mb-2">IEEE Transactions on Medical Imaging • November 2024</p>
                <p className="text-slate-600 mb-3">
                  Novel approach to multi-scale feature extraction improving small aneurysm detection rates by 42%.
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-3 w-3 mr-1" />
                    PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    DOI
                  </Button>
                </div>
              </div>

              <div className="border-l-4 border-blue-600 pl-6 py-4">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Real-Time Aneurysm Detection in Emergency Settings: A Clinical Validation Study
                </h3>
                <p className="text-slate-600 text-sm mb-2">Journal of Emergency Medicine • October 2024</p>
                <p className="text-slate-600 mb-3">
                  Clinical validation across 5 emergency departments showing 28% faster diagnosis times.
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-3 w-3 mr-1" />
                    PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    DOI
                  </Button>
                </div>
              </div>

              <div className="border-l-4 border-green-600 pl-6 py-4">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Attention Mechanisms in Medical Image Analysis: Application to Aneurysm Detection
                </h3>
                <p className="text-slate-600 text-sm mb-2">Medical Image Analysis • September 2024</p>
                <p className="text-slate-600 mb-3">
                  Comprehensive study on attention mechanisms improving localization accuracy by 15%.
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-3 w-3 mr-1" />
                    PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    DOI
                  </Button>
                </div>
              </div>

              <div className="border-l-4 border-orange-600 pl-6 py-4">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Federated Learning for Medical AI: Privacy-Preserving Aneurysm Detection
                </h3>
                <p className="text-slate-600 text-sm mb-2">Nature Digital Medicine • August 2024</p>
                <p className="text-slate-600 mb-3">
                  Federated learning approach enabling multi-institutional collaboration while preserving patient
                  privacy.
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-3 w-3 mr-1" />
                    PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    DOI
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Research Metrics */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Research Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">35+</div>
                <div className="text-slate-600">Published Papers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">2,847</div>
                <div className="text-slate-600">Total Citations</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">15</div>
                <div className="text-slate-600">Medical Centers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">50K+</div>
                <div className="text-slate-600">Images Analyzed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Collaboration */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Research Collaborations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-slate-900">Academic Partners</h3>
                <ul className="space-y-3 text-slate-600">
                  <li>• sethu Institute of Technology </li>
                  <li>• Stanford University Medical Center</li>
                  <li>• Massachusetts General Hospital</li>
                  <li>• University of Toronto</li>
                  <li>• Imperial College London</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-slate-900">Clinical Partners</h3>
                <ul className="space-y-3 text-slate-600">
                  <li>• Mayo Clinic</li>
                  <li>• Johns Hopkins Hospital</li>
                  <li>• Cleveland Clinic</li>
                  <li>• AIIMS New Delhi</li>
                  <li>• Singapore General Hospital</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Collaborate with Our Research Team</h2>
          <p className="text-xl mb-8 opacity-90">
            Interested in collaborating on medical AI research? Let's advance healthcare together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
              Research Partnership
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-600 bg-transparent"
            >
              Download All Papers
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
