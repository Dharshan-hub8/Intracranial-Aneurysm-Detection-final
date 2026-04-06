import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Eye, FileCheck, Users, AlertTriangle } from "lucide-react"

export default function HIPAACompliancePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">HIPAA Compliance</h1>
            <p className="text-lg text-muted-foreground">
              Our commitment to protecting health information and maintaining HIPAA compliance
            </p>
            <p className="text-sm text-muted-foreground mt-2">Compliance framework updated: January 15, 2024</p>
          </div>

          <div className="space-y-8">
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-blue-800">
                  <Shield className="h-5 w-5" />
                  <span>HIPAA Compliance Commitment</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-700 leading-relaxed">
                  NeuroAI is fully committed to HIPAA (Health Insurance Portability and Accountability Act) compliance.
                  We implement comprehensive administrative, physical, and technical safeguards to protect Protected
                  Health Information (PHI) and ensure the privacy and security of all medical data processed through our
                  platform.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileCheck className="h-5 w-5 text-secondary" />
                  <span>Administrative Safeguards</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Security Officer</h4>
                    <p className="text-sm text-muted-foreground">
                      Designated HIPAA Security Officer responsible for developing and implementing security policies.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Workforce Training</h4>
                    <p className="text-sm text-muted-foreground">
                      Regular HIPAA training for all employees with access to PHI and ongoing security awareness
                      programs.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Access Management</h4>
                    <p className="text-sm text-muted-foreground">
                      Formal procedures for granting, modifying, and terminating access to PHI based on job functions.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Incident Response</h4>
                    <p className="text-sm text-muted-foreground">
                      Comprehensive incident response procedures for identifying, reporting, and mitigating security
                      breaches.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-secondary" />
                  <span>Technical Safeguards</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Encryption and Data Protection</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Data in Transit</h4>
                      <p className="text-sm text-muted-foreground">
                        TLS 1.3 encryption for all data transmission between clients and servers.
                      </p>
                    </div>
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Data at Rest</h4>
                      <p className="text-sm text-muted-foreground">
                        AES-256 encryption for all stored PHI and medical imaging data.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Access Controls</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Multi-factor authentication (MFA) required for all user accounts</li>
                    <li>• Role-based access control (RBAC) with principle of least privilege</li>
                    <li>• Automatic session timeout and re-authentication requirements</li>
                    <li>• Regular access reviews and privilege audits</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Audit and Monitoring</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Comprehensive audit logging of all PHI access and modifications</li>
                    <li>• Real-time monitoring and alerting for suspicious activities</li>
                    <li>• Regular security assessments and vulnerability testing</li>
                    <li>• Automated backup and disaster recovery procedures</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="h-5 w-5 text-secondary" />
                  <span>Physical Safeguards</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Data Center Security</h4>
                    <p className="text-sm text-muted-foreground">
                      SOC 2 Type II certified data centers with 24/7 physical security, biometric access controls, and
                      environmental monitoring.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Workstation Security</h4>
                    <p className="text-sm text-muted-foreground">
                      Secure workstation configurations, automatic screen locks, and endpoint protection for all devices
                      accessing PHI.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Media Controls</h4>
                    <p className="text-sm text-muted-foreground">
                      Secure procedures for handling, storing, and disposing of electronic media containing PHI.
                    </p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-2">Facility Access</h4>
                    <p className="text-sm text-muted-foreground">
                      Restricted access to facilities where PHI is processed, with visitor logs and escort requirements.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-secondary" />
                  <span>Business Associate Agreements</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  NeuroAI enters into Business Associate Agreements (BAAs) with all covered entities and maintains
                  similar agreements with our subcontractors who may have access to PHI. These agreements ensure:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Appropriate use and disclosure limitations for PHI</li>
                  <li>• Implementation of required safeguards to protect PHI</li>
                  <li>• Reporting of any unauthorized use or disclosure of PHI</li>
                  <li>• Return or destruction of PHI upon contract termination</li>
                  <li>• Compliance with all applicable HIPAA requirements</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Data Breach Response</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-orange-800">Breach Notification Procedures</h4>
                      <p className="text-sm text-orange-700 mt-1">
                        In the event of a data breach involving PHI, we will notify affected parties within 60 days as
                        required by HIPAA regulations.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Our Response Process</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xs font-bold">
                        1
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Immediate containment and assessment of the security incident
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xs font-bold">
                        2
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Investigation to determine the scope and cause of the breach
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xs font-bold">
                        3
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Notification to affected covered entities and individuals as required
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xs font-bold">
                        4
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Implementation of corrective measures to prevent future incidents
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Compliance Monitoring and Auditing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Regular Assessments</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Annual HIPAA risk assessments and security evaluations</li>
                    <li>• Third-party security audits and penetration testing</li>
                    <li>• Continuous monitoring of security controls and procedures</li>
                    <li>• Regular review and update of policies and procedures</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Certifications and Standards</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">SOC 2 Type II</h4>
                      <p className="text-sm text-muted-foreground">Annual SOC 2 Type II audits for security controls</p>
                    </div>
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">ISO 27001</h4>
                      <p className="text-sm text-muted-foreground">
                        Information security management system certification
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
                  For questions about our HIPAA compliance program or to report a potential security incident:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p>
                    <strong>HIPAA Security Officer:</strong> security@neuroai.com
                  </p>
                  <p>
                    <strong>Privacy Officer:</strong> privacy@neuroai.com
                  </p>
                  <p>
                    <strong>Incident Reporting:</strong> incident@neuroai.com (24/7)
                  </p>
                  <p>
                    <strong>Compliance Team:</strong> compliance@neuroai.com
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
