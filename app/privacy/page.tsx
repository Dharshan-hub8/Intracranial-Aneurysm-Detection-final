import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Eye, Database, Users } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
            <p className="text-lg text-muted-foreground">
              How we collect, use, and protect your personal and medical information
            </p>
            <p className="text-sm text-muted-foreground mt-2">Last updated: January 15, 2024</p>
          </div>

          <div className="space-y-8">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-secondary" />
                  <span>Our Commitment to Privacy</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p className="text-muted-foreground leading-relaxed">
                  NeuroAI is committed to protecting your privacy and maintaining the confidentiality of your personal
                  and medical information. This Privacy Policy explains how we collect, use, disclose, and safeguard
                  your information when you use our AI-powered medical imaging platform.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  As a healthcare technology provider, we comply with all applicable privacy laws, including HIPAA
                  (Health Insurance Portability and Accountability Act), GDPR (General Data Protection Regulation), and
                  other relevant data protection regulations.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="h-5 w-5 text-secondary" />
                  <span>Information We Collect</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Personal Information</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Name, email address, and contact information</li>
                    <li>• Professional credentials and medical license information</li>
                    <li>• Institution and department affiliation</li>
                    <li>• Account preferences and settings</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Medical Data</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Medical images (CT scans, MRI scans, X-rays)</li>
                    <li>• Patient identifiers (when provided)</li>
                    <li>• Analysis results and AI-generated reports</li>
                    <li>• Clinical annotations and notes</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Usage Information</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Platform usage patterns and analytics</li>
                    <li>• Device information and IP addresses</li>
                    <li>• Log files and system performance data</li>
                    <li>• Feature usage and interaction data</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="h-5 w-5 text-secondary" />
                  <span>How We Use Your Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Medical Analysis</h4>
                    <p className="text-sm text-muted-foreground">
                      Process medical images through our AI algorithms to detect intracranial aneurysms and provide
                      diagnostic assistance.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Service Improvement</h4>
                    <p className="text-sm text-muted-foreground">
                      Analyze usage patterns to improve our AI models, enhance platform performance, and develop new
                      features.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Communication</h4>
                    <p className="text-sm text-muted-foreground">
                      Send you analysis results, system notifications, security alerts, and important platform updates.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Compliance & Security</h4>
                    <p className="text-sm text-muted-foreground">
                      Maintain audit trails, ensure regulatory compliance, and protect against unauthorized access or
                      misuse.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-secondary" />
                  <span>Data Security & Protection</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Encryption</h4>
                    <p className="text-sm text-muted-foreground">
                      All data is encrypted in transit using TLS 1.3 and at rest using AES-256 encryption.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Access Controls</h4>
                    <p className="text-sm text-muted-foreground">
                      Role-based access controls ensure only authorized personnel can access your data.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Audit Logging</h4>
                    <p className="text-sm text-muted-foreground">
                      Comprehensive audit trails track all data access and modifications.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Infrastructure</h4>
                    <p className="text-sm text-muted-foreground">
                      Hosted on HIPAA-compliant cloud infrastructure with 24/7 monitoring.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-secondary" />
                  <span>Information Sharing</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    We do not sell, trade, or otherwise transfer your personal or medical information to third parties
                    without your explicit consent, except in the following limited circumstances:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• With your healthcare institution when you are affiliated with them</li>
                    <li>• With service providers who assist in platform operations (under strict confidentiality)</li>
                    <li>• When required by law or to protect rights, property, or safety</li>
                    <li>• For anonymized research purposes (with all identifying information removed)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Your Rights & Choices</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    You have the following rights regarding your personal and medical information:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Access & Portability</h4>
                      <p className="text-sm text-muted-foreground">
                        Request access to your data and receive it in a portable format.
                      </p>
                    </div>
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Correction</h4>
                      <p className="text-sm text-muted-foreground">
                        Request correction of inaccurate or incomplete information.
                      </p>
                    </div>
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Deletion</h4>
                      <p className="text-sm text-muted-foreground">
                        Request deletion of your personal data (subject to legal requirements).
                      </p>
                    </div>
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Opt-out</h4>
                      <p className="text-sm text-muted-foreground">
                        Opt out of non-essential communications and data processing.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p>
                    <strong>Privacy Officer:</strong> privacy@neuroai.com
                  </p>
                  <p>
                    <strong>Data Protection Officer:</strong> dpo@neuroai.com
                  </p>
                  <p>
                    <strong>General Inquiries:</strong> support@neuroai.com
                  </p>
                  <p>
                    <strong>Address:</strong> 123 Medical Center Drive, Healthcare City, HC 12345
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
