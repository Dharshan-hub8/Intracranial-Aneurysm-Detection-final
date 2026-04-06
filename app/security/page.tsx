import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Eye, Server, Key, AlertTriangle } from "lucide-react"

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Security & Infrastructure</h1>
            <p className="text-lg text-muted-foreground">
              Enterprise-grade security measures protecting your medical data and AI analysis platform
            </p>
            <p className="text-sm text-muted-foreground mt-2">Security framework updated: January 15, 2024</p>
          </div>

          <div className="space-y-8">
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-green-800">
                  <Shield className="h-5 w-5" />
                  <span>Security-First Architecture</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-700 leading-relaxed">
                  NeuroAI is built with security as a foundational principle. Our platform employs multiple layers of
                  protection, from infrastructure to application level, ensuring the highest standards of data security
                  and privacy for medical information.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-secondary" />
                  <span>Data Encryption</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Encryption in Transit</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• TLS 1.3 for all client-server communications</li>
                      <li>• Perfect Forward Secrecy (PFS)</li>
                      <li>• Certificate pinning and HSTS</li>
                      <li>• End-to-end encryption for file uploads</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Encryption at Rest</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• AES-256 encryption for all stored data</li>
                      <li>• Encrypted database storage</li>
                      <li>• Secure key management (HSM)</li>
                      <li>• Encrypted backup and archival systems</li>
                    </ul>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2">Key Management</h4>
                  <p className="text-sm text-blue-700">
                    All encryption keys are managed through Hardware Security Modules (HSMs) with automatic key
                    rotation, secure key escrow, and multi-party authorization for key operations.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Key className="h-5 w-5 text-secondary" />
                  <span>Access Control & Authentication</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Multi-Factor Authentication</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-card rounded-lg border text-center">
                      <div className="text-2xl mb-2">🔐</div>
                      <h4 className="font-medium text-foreground mb-1">TOTP</h4>
                      <p className="text-xs text-muted-foreground">Time-based One-Time Passwords</p>
                    </div>
                    <div className="p-4 bg-card rounded-lg border text-center">
                      <div className="text-2xl mb-2">📱</div>
                      <h4 className="font-medium text-foreground mb-1">SMS/Push</h4>
                      <p className="text-xs text-muted-foreground">Mobile authentication</p>
                    </div>
                    <div className="p-4 bg-card rounded-lg border text-center">
                      <div className="text-2xl mb-2">🔑</div>
                      <h4 className="font-medium text-foreground mb-1">Hardware Keys</h4>
                      <p className="text-xs text-muted-foreground">FIDO2/WebAuthn support</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Role-Based Access Control (RBAC)</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Principle of least privilege access</li>
                    <li>• Granular permissions based on job functions</li>
                    <li>• Automatic access reviews and recertification</li>
                    <li>• Just-in-time (JIT) access for administrative functions</li>
                    <li>• Session management with automatic timeout</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Server className="h-5 w-5 text-secondary" />
                  <span>Infrastructure Security</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Cloud Infrastructure</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">AWS Security</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• SOC 2 Type II certified data centers</li>
                        <li>• 24/7 physical security and monitoring</li>
                        <li>• Biometric access controls</li>
                        <li>• Environmental monitoring and controls</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Network Security</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Virtual Private Cloud (VPC) isolation</li>
                        <li>• Web Application Firewall (WAF)</li>
                        <li>• DDoS protection and mitigation</li>
                        <li>• Network segmentation and micro-segmentation</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Application Security</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Secure coding practices and code reviews</li>
                    <li>• Static Application Security Testing (SAST)</li>
                    <li>• Dynamic Application Security Testing (DAST)</li>
                    <li>• Dependency scanning and vulnerability management</li>
                    <li>• Container security and image scanning</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="h-5 w-5 text-secondary" />
                  <span>Monitoring & Incident Response</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">24/7 Security Monitoring</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">SIEM & Analytics</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Real-time log analysis and correlation</li>
                        <li>• Machine learning-based threat detection</li>
                        <li>• Behavioral analytics and anomaly detection</li>
                        <li>• Automated incident response workflows</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Audit Logging</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Comprehensive audit trails</li>
                        <li>• Immutable log storage</li>
                        <li>• User activity monitoring</li>
                        <li>• Data access and modification tracking</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Incident Response Process</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600 text-sm font-bold">
                        1
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">Detection & Analysis</h4>
                        <p className="text-sm text-muted-foreground">
                          Automated detection systems and security team analysis
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600 text-sm font-bold">
                        2
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">Containment & Eradication</h4>
                        <p className="text-sm text-muted-foreground">Immediate containment and removal of threats</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-sm font-bold">
                        3
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">Recovery & Lessons Learned</h4>
                        <p className="text-sm text-muted-foreground">System restoration and process improvement</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Compliance & Certifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 bg-card rounded-lg border text-center">
                    <div className="text-3xl mb-2">🏥</div>
                    <h4 className="font-medium text-foreground mb-1">HIPAA</h4>
                    <p className="text-xs text-muted-foreground">Health Insurance Portability and Accountability Act</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border text-center">
                    <div className="text-3xl mb-2">🔒</div>
                    <h4 className="font-medium text-foreground mb-1">SOC 2 Type II</h4>
                    <p className="text-xs text-muted-foreground">Security, Availability, and Confidentiality</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border text-center">
                    <div className="text-3xl mb-2">🌐</div>
                    <h4 className="font-medium text-foreground mb-1">ISO 27001</h4>
                    <p className="text-xs text-muted-foreground">Information Security Management</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border text-center">
                    <div className="text-3xl mb-2">🇪🇺</div>
                    <h4 className="font-medium text-foreground mb-1">GDPR</h4>
                    <p className="text-xs text-muted-foreground">General Data Protection Regulation</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border text-center">
                    <div className="text-3xl mb-2">🏛️</div>
                    <h4 className="font-medium text-foreground mb-1">FedRAMP</h4>
                    <p className="text-xs text-muted-foreground">Federal Risk and Authorization Management</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border text-center">
                    <div className="text-3xl mb-2">🛡️</div>
                    <h4 className="font-medium text-foreground mb-1">NIST</h4>
                    <p className="text-xs text-muted-foreground">Cybersecurity Framework</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-secondary" />
                  <span>Security Best Practices for Users</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Account Security</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Use strong, unique passwords for your NeuroAI account</li>
                    <li>• Enable multi-factor authentication (MFA)</li>
                    <li>• Regularly review your account activity and access logs</li>
                    <li>• Log out of shared or public computers</li>
                    <li>• Report suspicious activity immediately</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Data Handling</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Only upload data you are authorized to share</li>
                    <li>• Ensure patient consent for data processing where required</li>
                    <li>• Use secure networks when accessing the platform</li>
                    <li>• Follow your institution's data governance policies</li>
                    <li>• Regularly delete unnecessary data from your account</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Security Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For security-related inquiries, vulnerability reports, or incident reporting:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p>
                    <strong>Security Team:</strong> security@neuroai.com
                  </p>
                  <p>
                    <strong>Vulnerability Reports:</strong> security-reports@neuroai.com
                  </p>
                  <p>
                    <strong>Incident Response (24/7):</strong> incident@neuroai.com
                  </p>
                  <p>
                    <strong>PGP Key:</strong> Available at security.neuroai.com/pgp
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
