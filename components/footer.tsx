import Link from "next/link"
import { Brain, Mail, Phone, MapPin, Globe, Award, Users, FileText } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">NeuroAI</span>
                <span className="text-sm text-slate-300">
                  CNN-Based Detection Approach for Intracranial Aneurysm Detection
                </span>
              </div>
            </Link>
            <p className="text-slate-300 mb-6 max-w-md leading-relaxed">
              Advanced AI-powered medical imaging solution for early aneurysm detection. Academic research project
              focused on improving medical diagnostics through cutting-edge computer vision and deep learning
              techniques.
            </p>

            <div className="space-y-3">
              <h4 className="font-semibold text-white mb-3">Contact Information</h4>
              <div className="flex items-center text-sm text-slate-300">
                <Mail className="h-4 w-4 mr-3 text-purple-400" />
                d112895@gmail.com
              </div>
              <div className="flex items-center text-sm text-slate-300">
                <Phone className="h-4 w-4 mr-3 text-purple-400" />
                +91 8248897142
              </div>
              <div className="flex items-center text-sm text-slate-300">
                <MapPin className="h-4 w-4 mr-3 text-purple-400" />
               sethu Institute of Technology, kariappati - Tamil Nadu, India
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Solutions</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/aneurysm-detection"
                  className="text-slate-300 hover:text-purple-400 transition-colors flex items-center"
                >
                  <Brain className="h-4 w-4 mr-2" />
                  Aneurysm Detection
                </Link>
              </li>
              <li>
                <Link
                  href="/api-integration"
                  className="text-slate-300 hover:text-purple-400 transition-colors flex items-center"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  API Integration
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/documentation"
                  className="text-slate-300 hover:text-purple-400 transition-colors flex items-center"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="/research"
                  className="text-slate-300 hover:text-purple-400 transition-colors flex items-center"
                >
                  <Award className="h-4 w-4 mr-2" />
                  Research Papers
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-300 hover:text-purple-400 transition-colors flex items-center"
                >
                  <Users className="h-4 w-4 mr-2" />
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 hover:text-purple-400 transition-colors flex items-center"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-8">
              <p className="text-sm text-slate-300">© 2024 NeuroAI - Academic Research Project. All rights reserved.</p>
              <div className="flex items-center space-x-4 text-xs text-slate-400">
                <span className="flex items-center">
                  <Award className="h-3 w-3 mr-1" />
                  SIT Academic Project
                </span>
                <span className="flex items-center">
                  <Brain className="h-3 w-3 mr-1" />
                  AI Research
                </span>
              </div>
            </div>

            <div className="text-sm text-slate-400">
              <p>B.E Computer Science and Engineering</p>
              <p className="text-xs">Sethu Institute of Technology (SCOPE)</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
