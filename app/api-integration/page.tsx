import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, Zap, Shield, Globe, CheckCircle, Copy } from "lucide-react"
import Link from "next/link"

export default function APIIntegrationPage() {
  const id = "job_123" // Declare the id variable

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg">
              <Code className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-6">API Integration</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Seamlessly integrate our AI-powered aneurysm detection into your existing systems with our robust REST API.
            Built for healthcare applications with enterprise-grade security.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/documentation">
              <Button size="lg" style={{ background: "#7c3aed", color: "#ffffff" }} className="hover:bg-purple-700">
                View API Docs
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="border-purple-200 text-purple-700 bg-transparent">
              Get API Key
            </Button>
          </div>
        </div>

        {/* API Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-purple-100 rounded-lg p-3 mr-4">
                  <Zap className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Fast Processing</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Process medical images in under 30 seconds with our optimized cloud infrastructure. Auto-scaling ensures
                consistent performance during peak loads.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 rounded-lg p-3 mr-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>HIPAA Compliant</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                End-to-end encryption, secure data handling, and full HIPAA compliance. Images are processed and
                immediately deleted from our servers.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-green-100 rounded-lg p-3 mr-4">
                  <Globe className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Global Availability</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                99.9% uptime SLA with global edge locations. Low-latency processing from data centers in US, Europe, and
                Asia-Pacific regions.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* API Endpoints */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">API Endpoints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="border rounded-lg p-4 bg-slate-50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium mr-3">POST</span>
                    <code className="text-slate-900 font-mono">/api/v1/analyze</code>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-slate-600 mb-3">Upload and analyze medical images for aneurysm detection</p>
                <div className="bg-slate-900 rounded p-3 text-sm">
                  <code className="text-green-400">
                    curl -X POST https://api.neuroai.com/v1/analyze \<br />
                    &nbsp;&nbsp;-H "Authorization: Bearer YOUR_API_KEY" \<br />
                    &nbsp;&nbsp;-H "Content-Type: multipart/form-data" \<br />
                    &nbsp;&nbsp;-F "image=@scan.dcm"
                  </code>
                </div>
              </div>

              <div className="border rounded-lg p-4 bg-slate-50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium mr-3">GET</span>
                    <code className="text-slate-900 font-mono">/api/v1/results/{id}</code>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-slate-600 mb-3">Retrieve analysis results by job ID</p>
                <div className="bg-slate-900 rounded p-3 text-sm">
                  <code className="text-green-400">
                    curl -X GET https://api.neuroai.com/v1/results/job_123 \<br />
                    &nbsp;&nbsp;-H "Authorization: Bearer YOUR_API_KEY"
                  </code>
                </div>
              </div>

              <div className="border rounded-lg p-4 bg-slate-50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm font-medium mr-3">
                      GET
                    </span>
                    <code className="text-slate-900 font-mono">/api/v1/status</code>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-slate-600 mb-3">Check API status and health</p>
                <div className="bg-slate-900 rounded p-3 text-sm">
                  <code className="text-green-400">
                    curl -X GET https://api.neuroai.com/v1/status \<br />
                    &nbsp;&nbsp;-H "Authorization: Bearer YOUR_API_KEY"
                  </code>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Response Format */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Response Format</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-900 rounded-lg p-6 text-sm overflow-x-auto">
              <code className="text-green-400">
                {`{
  "job_id": "job_123456789",
  "status": "completed",
  "results": {
    "aneurysm_detected": true,
    "confidence_score": 0.94,
    "location": {
      "x": 245,
      "y": 178,
      "z": 89
    },
    "size": {
      "diameter_mm": 4.2,
      "volume_mm3": 38.7
    },
    "risk_level": "moderate",
    "recommendations": [
      "Follow-up imaging in 6 months",
      "Neurosurgical consultation recommended"
    ]
  },
  "processing_time_ms": 24500,
  "timestamp": "2024-01-15T10:30:00Z"
}`}
              </code>
            </div>
          </CardContent>
        </Card>

        {/* Integration Benefits */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Integration Benefits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-slate-900">For Developers</h3>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    RESTful API with comprehensive documentation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    SDKs available for Python, JavaScript, and Java
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Webhook support for real-time notifications
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Sandbox environment for testing
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-slate-900">For Healthcare IT</h3>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    DICOM and HL7 FHIR compatibility
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Easy PACS system integration
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Enterprise security and compliance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    24/7 technical support
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">API Pricing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="border rounded-lg p-6 text-center">
                <h3 className="text-lg font-semibold mb-2">Starter</h3>
                <div className="text-3xl font-bold text-purple-600 mb-4">
                  $0.50<span className="text-sm text-slate-600">/scan</span>
                </div>
                <ul className="text-sm text-slate-600 space-y-2 mb-6">
                  <li>Up to 1,000 scans/month</li>
                  <li>Standard processing speed</li>
                  <li>Email support</li>
                </ul>
                <Button variant="outline" className="w-full bg-transparent">
                  Get Started
                </Button>
              </div>

              <div className="border-2 border-purple-600 rounded-lg p-6 text-center relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm">
                  Popular
                </div>
                <h3 className="text-lg font-semibold mb-2">Professional</h3>
                <div className="text-3xl font-bold text-purple-600 mb-4">
                  $0.30<span className="text-sm text-slate-600">/scan</span>
                </div>
                <ul className="text-sm text-slate-600 space-y-2 mb-6">
                  <li>Up to 10,000 scans/month</li>
                  <li>Priority processing</li>
                  <li>Phone & email support</li>
                  <li>Custom webhooks</li>
                </ul>
                <Button className="w-full" style={{ background: "#7c3aed", color: "#ffffff" }}>
                  Get Started
                </Button>
              </div>

              <div className="border rounded-lg p-6 text-center">
                <h3 className="text-lg font-semibold mb-2">Enterprise</h3>
                <div className="text-3xl font-bold text-purple-600 mb-4">Custom</div>
                <ul className="text-sm text-slate-600 space-y-2 mb-6">
                  <li>Unlimited scans</li>
                  <li>Dedicated infrastructure</li>
                  <li>24/7 phone support</li>
                  <li>Custom integrations</li>
                  <li>SLA guarantees</li>
                </ul>
                <Button variant="outline" className="w-full bg-transparent">
                  Contact Sales
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Integrate?</h2>
          <p className="text-xl mb-8 opacity-90">
            Start building with our API in minutes. Get your free API key today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
              Get API Key
            </Button>
            <Link href="/documentation">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-600 bg-transparent"
              >
                View Documentation
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
