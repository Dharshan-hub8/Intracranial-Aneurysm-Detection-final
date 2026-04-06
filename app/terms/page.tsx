import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, AlertTriangle, Scale, Shield } from "lucide-react"

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
            <p className="text-lg text-muted-foreground">Legal terms and conditions for using the NeuroAI platform</p>
            <p className="text-sm text-muted-foreground mt-2">Last updated: January 15, 2024</p>
          </div>

          <div className="space-y-8">
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-orange-800">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Important Medical Disclaimer</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-orange-700 leading-relaxed">
                  NeuroAI is a diagnostic assistance tool intended for use by qualified medical professionals only. It
                  does not replace clinical judgment, professional medical advice, diagnosis, or treatment. Always
                  consult with qualified healthcare providers for medical decisions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-secondary" />
                  <span>Acceptance of Terms</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using NeuroAI ("the Service"), you accept and agree to be bound by the terms and
                  provision of this agreement. If you do not agree to abide by the above, please do not use this
                  service. These Terms of Service constitute a legally binding agreement between you and NeuroAI Inc.
                  ("Company", "we", "us", or "our").
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Eligibility and User Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Professional Qualification Requirements</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Must be a licensed medical professional or authorized healthcare worker</li>
                    <li>• Must have appropriate training in medical imaging interpretation</li>
                    <li>• Must be affiliated with a recognized healthcare institution</li>
                    <li>• Must comply with all applicable medical practice regulations</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Account Responsibilities</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Maintain the confidentiality of your account credentials</li>
                    <li>• Ensure all information provided is accurate and up-to-date</li>
                    <li>• Use the service only for legitimate medical purposes</li>
                    <li>• Comply with your institution's policies and procedures</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Service Description and Limitations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">What NeuroAI Provides</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• AI-powered analysis of medical images for intracranial aneurysm detection</li>
                    <li>• Confidence scores and risk assessments based on algorithmic analysis</li>
                    <li>• Visualization tools and reporting capabilities</li>
                    <li>• Secure storage and management of medical imaging data</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Service Limitations</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Results are probabilistic and may contain false positives or false negatives</li>
                    <li>• Not intended as a substitute for professional medical judgment</li>
                    <li>• Performance may vary based on image quality and patient factors</li>
                    <li>• Should be used as one component of comprehensive patient evaluation</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-secondary" />
                  <span>Data Security and HIPAA Compliance</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Our Commitments</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Maintain HIPAA-compliant infrastructure and processes</li>
                    <li>• Implement appropriate technical and administrative safeguards</li>
                    <li>• Provide audit trails and access controls</li>
                    <li>• Encrypt all data in transit and at rest</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Your Responsibilities</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Ensure you have proper authorization to upload patient data</li>
                    <li>• Comply with your institution's data governance policies</li>
                    <li>• Obtain necessary patient consents where required</li>
                    <li>• Report any suspected security incidents immediately</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Intellectual Property Rights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">NeuroAI Intellectual Property</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    The NeuroAI platform, including all software, algorithms, AI models, user interfaces, and
                    documentation, is protected by intellectual property laws. You are granted a limited, non-exclusive,
                    non-transferable license to use the service for its intended medical purposes.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Your Data Rights</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You retain ownership of all medical images and patient data you upload. By using our service, you
                    grant us a limited license to process this data solely for the purpose of providing AI analysis
                    services. We do not claim ownership of your medical data.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Scale className="h-5 w-5 text-secondary" />
                  <span>Liability and Disclaimers</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h4 className="font-medium text-red-800 mb-2">Medical Liability Disclaimer</h4>
                  <p className="text-sm text-red-700">
                    NeuroAI provides diagnostic assistance tools only. The Company is not liable for medical decisions,
                    patient outcomes, or clinical consequences resulting from the use of our platform. Healthcare
                    providers remain solely responsible for all medical decisions and patient care.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Limitation of Liability</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Service is provided "as is" without warranties of any kind</li>
                    <li>• We do not guarantee 100% accuracy of AI analysis results</li>
                    <li>• Liability is limited to the amount paid for the service</li>
                    <li>• We are not liable for indirect, consequential, or punitive damages</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Termination and Suspension</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Grounds for Termination</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Violation of these Terms of Service</li>
                    <li>• Misuse of the platform or unauthorized access attempts</li>
                    <li>• Failure to maintain required professional qualifications</li>
                    <li>• Non-payment of fees or breach of payment terms</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Data Retention After Termination</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Upon termination, we will provide you with access to export your data for a period of 30 days. After
                    this period, data may be deleted in accordance with our data retention policies and legal
                    requirements.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Governing Law and Dispute Resolution</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  These Terms of Service are governed by the laws of the State of California, United States. Any
                  disputes arising from these terms or your use of the service will be resolved through binding
                  arbitration in accordance with the rules of the American Arbitration Association.
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p>
                    <strong>Contact for Legal Matters:</strong> legal@neuroai.com
                  </p>
                  <p>
                    <strong>Address:</strong> NeuroAI Inc., 123 Medical Center Drive, Healthcare City, HC 12345
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
