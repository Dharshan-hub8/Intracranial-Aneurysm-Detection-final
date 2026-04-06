import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Code, Download, ExternalLink, FileText, Zap } from "lucide-react"

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg">
              <BookOpen className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Documentation</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Comprehensive guides, API references, and technical documentation for integrating our AI-powered aneurysm
            detection system into your healthcare applications.
          </p>
        </div>

        {/* Quick Start */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center">
              <Zap className="h-6 w-6 text-purple-600 mr-3" />
              Quick Start Guide
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">1. Get Your API Key</h3>
                <p className="text-slate-600 mb-4">
                  Sign up for a free account and generate your API key from the dashboard.
                </p>
                <Button variant="outline" size="sm">
                  Get API Key <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">2. Make Your First Request</h3>
                <div className="bg-slate-900 rounded p-3 text-sm">
                  <code className="text-green-400">
                    curl -X POST https://api.neuroai.com/v1/analyze \<br />
                    &nbsp;&nbsp;-H "Authorization: Bearer YOUR_API_KEY" \<br />
                    &nbsp;&nbsp;-F "image=@brain_scan.dcm"
                  </code>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Documentation Sections */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-purple-100 rounded-lg p-3 mr-4">
                  <Code className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>API Reference</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Complete API documentation with endpoints, parameters, and response formats.
              </p>
              <ul className="text-sm text-slate-600 space-y-1 mb-4">
                <li>• Authentication methods</li>
                <li>• Request/response examples</li>
                <li>• Error codes and handling</li>
                <li>• Rate limiting guidelines</li>
              </ul>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                View API Docs
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 rounded-lg p-3 mr-4">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Integration Guide</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Step-by-step integration guides for popular platforms and frameworks.
              </p>
              <ul className="text-sm text-slate-600 space-y-1 mb-4">
                <li>• PACS system integration</li>
                <li>• DICOM workflow setup</li>
                <li>• Webhook configuration</li>
                <li>• Security best practices</li>
              </ul>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                View Guide
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="bg-green-100 rounded-lg p-3 mr-4">
                  <Download className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>SDKs & Libraries</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">Official SDKs and code libraries for popular programming languages.</p>
              <ul className="text-sm text-slate-600 space-y-1 mb-4">
                <li>• Python SDK</li>
                <li>• JavaScript/Node.js</li>
                <li>• Java library</li>
                <li>• C# .NET package</li>
              </ul>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Download SDKs
              </Button>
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
                <h3 className="text-lg font-semibold mb-4 text-slate-900">Supported Image Formats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                    <span className="font-medium">DICOM (.dcm)</span>
                    <span className="text-green-600 text-sm">Recommended</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                    <span className="font-medium">NIfTI (.nii, .nii.gz)</span>
                    <span className="text-green-600 text-sm">Supported</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                    <span className="font-medium">TIFF (.tif, .tiff)</span>
                    <span className="text-green-600 text-sm">Supported</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                    <span className="font-medium">PNG, JPEG</span>
                    <span className="text-yellow-600 text-sm">Limited</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 text-slate-900">System Requirements</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded">
                    <div className="font-medium mb-1">Image Resolution</div>
                    <div className="text-sm text-slate-600">
                      Minimum: 256x256 pixels
                      <br />
                      Recommended: 512x512 or higher
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded">
                    <div className="font-medium mb-1">File Size Limit</div>
                    <div className="text-sm text-slate-600">
                      Maximum: 100MB per image
                      <br />
                      Batch processing: Up to 10 images
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded">
                    <div className="font-medium mb-1">Processing Time</div>
                    <div className="text-sm text-slate-600">
                      Typical: 15-30 seconds
                      <br />
                      Complex cases: Up to 60 seconds
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Code Examples */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Code Examples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Python Example</h3>
                <div className="bg-slate-900 rounded-lg p-4 text-sm overflow-x-auto">
                  <code className="text-green-400">
                    {`import requests

# Upload and analyze image
url = "https://api.neuroai.com/v1/analyze"
headers = {"Authorization": "Bearer YOUR_API_KEY"}
files = {"image": open("brain_scan.dcm", "rb")}

response = requests.post(url, headers=headers, files=files)
result = response.json()

print(f"Aneurysm detected: {result['results']['aneurysm_detected']}")
print(f"Confidence: {result['results']['confidence_score']:.2f}")`}
                  </code>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">JavaScript Example</h3>
                <div className="bg-slate-900 rounded-lg p-4 text-sm overflow-x-auto">
                  <code className="text-green-400">
                    {`const formData = new FormData();
formData.append('image', fileInput.files[0]);

fetch('https://api.neuroai.com/v1/analyze', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: formData
})
.then(response => response.json())
.then(data => {
  console.log('Analysis complete:', data.results);
})
.catch(error => console.error('Error:', error));`}
                  </code>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support Resources */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Support Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">FAQ</h3>
                <p className="text-sm text-slate-600 mb-4">Common questions and troubleshooting guides</p>
                <Button variant="outline" size="sm">
                  View FAQ
                </Button>
              </div>

              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <ExternalLink className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Community Forum</h3>
                <p className="text-sm text-slate-600 mb-4">Connect with other developers and get help</p>
                <Button variant="outline" size="sm">
                  Join Forum
                </Button>
              </div>

              <div className="text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Download className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Sample Data</h3>
                <p className="text-sm text-slate-600 mb-4">Download sample DICOM files for testing</p>
                <Button variant="outline" size="sm">
                  Download
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Need Help Getting Started?</h2>
          <p className="text-xl mb-8 opacity-90">Our technical team is here to help you integrate successfully</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
              Contact Support
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-600 bg-transparent"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
