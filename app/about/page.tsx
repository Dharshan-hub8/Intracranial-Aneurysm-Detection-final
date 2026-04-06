import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Brain, Users, Award, Mail, Phone } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Project Title */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg">
                <Brain className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              CNN-BASED DETECTION APPROACH FOR INTRACRANIAL ANEURYSM DETECTION
            </h1>
            <p className="text-xl text-slate-600">
              Advanced AI-powered medical imaging solution for early aneurysm detection
            </p>
          </div>

          {/* Project Team */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Users className="h-6 w-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-slate-900">Project Team</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="bg-purple-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-purple-600">ID</span>
                  </div>
                  <h3 className="font-semibold text-slate-900">DHARSHAN I</h3>
                  <p className="text-purple-600 font-medium">22CS033</p>
                  <p className="text-sm text-slate-600">Lead Developer</p>
                </div>

                <div className="text-center">
                  <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">AR</span>
                  </div>
                  <h3 className="font-semibold text-slate-900">ASHWIN R</h3>
                  <p className="text-purple-600 font-medium">22CS061</p>
                  <p className="text-sm text-slate-600">Lead Developer</p>
                </div>

                <div className="text-center">
                  <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-green-600">DK</span>
                  </div>
                  <h3 className="font-semibold text-slate-900">DHANA KESAVAN P</h3>
                  <p className="text-purple-600 font-medium">22CS195</p>
                  <p className="text-sm text-slate-600">AI Researcher</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Supervision */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Award className="h-6 w-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-slate-900">Project Supervision</h2>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-600 rounded-full w-16 h-16 flex items-center justify-center mr-4">
                    <span className="text-xl font-bold text-white">LB</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Dr.LALITHA B</h3>
                    <p className="text-purple-600 font-medium">Professor Grade 1</p>
                    <p className="text-slate-600"> Computer Science and Engineering (SCOPE)</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Institution */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Academic Institution</h2>
                <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">B.E in Computer Science and Engineering</h3>
                  <p className="text-lg text-slate-700 mb-2"> Computer Science and Engineering (SCOPE)</p>
                  <p className="text-xl font-semibold text-orange-600">Sethu Institute of Technology,Kariapatti </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Mail className="h-6 w-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-slate-900">Contact Information</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-purple-600 mr-3" />
                  <div>
                    <p className="font-medium text-slate-900">Phone</p>
                    <p className="text-slate-600">+91 8248897142</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-purple-600 mr-3" />
                  <div>
                    <p className="font-medium text-slate-900">Email</p>
                    <p className="text-slate-600">
                      d1128955@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center md:col-span-2">
                  <Mail className="h-5 w-5 text-purple-600 mr-3" />
                  <div>
                    <p className="font-medium text-slate-900">Academic Email</p>
                    <p className="text-slate-600">
                      d1128955@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
