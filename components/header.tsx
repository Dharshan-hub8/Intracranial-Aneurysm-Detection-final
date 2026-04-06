"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Brain, ChevronDown, FileText, BookOpen, Award } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-slate-900">NeuroAI</span>
              <span className="text-xs text-slate-600 hidden sm:block">Advanced Medical Imaging</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-purple-600 transition-colors">
              Home
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors">
                Solutions <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuItem asChild>
                  <Link href="/aneurysm-detection" className="flex items-center">
                    <Brain className="mr-2 h-4 w-4" />
                    Aneurysm Detection
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/api-integration" className="flex items-center">
                    <FileText className="mr-2 h-4 w-4" />
                    API Integration
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors">
                Resources <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuItem asChild>
                  <Link href="/documentation" className="flex items-center">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Documentation
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/research" className="flex items-center">
                    <Award className="mr-2 h-4 w-4" />
                    Research Papers
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors">
              About Us
            </Link>

            <Link
              href="/contact"
              className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors"
            >
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/demo">
              <Button
                variant="outline"
                size="sm"
                className="border-purple-200 text-purple-700 hover:bg-purple-50 bg-transparent"
              >
                Try Demo
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" style={{ background: "#7c3aed", color: "#ffffff" }} className="hover:bg-purple-700">
                Get Started Free
              </Button>
            </Link>
          </div>

          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              <Link
                href="/"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-purple-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>

              <div className="px-3 py-2">
                <p className="text-sm font-medium text-slate-600 mb-2">Solutions</p>
                <div className="space-y-1 ml-4">
                  <Link
                    href="/aneurysm-detection"
                    className="block py-1 text-sm text-slate-600 hover:text-purple-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Aneurysm Detection
                  </Link>
                  <Link
                    href="/api-integration"
                    className="block py-1 text-sm text-slate-600 hover:text-purple-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    API Integration
                  </Link>
                </div>
              </div>

              <div className="px-3 py-2">
                <p className="text-sm font-medium text-slate-600 mb-2">Resources</p>
                <div className="space-y-1 ml-4">
                  <Link
                    href="/documentation"
                    className="block py-1 text-sm text-slate-600 hover:text-purple-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Documentation
                  </Link>
                  <Link
                    href="/research"
                    className="block py-1 text-sm text-slate-600 hover:text-purple-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Research Papers
                  </Link>
                </div>
              </div>

              <Link
                href="/about"
                className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-purple-600"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-purple-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>

              <div className="pt-4 pb-3 border-t">
                <div className="space-y-2 px-3">
                  <Link href="/demo" onClick={() => setIsMenuOpen(false)}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-purple-200 text-purple-700 bg-transparent"
                    >
                      Try Demo
                    </Button>
                  </Link>
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                    <Button size="sm" className="w-full" style={{ background: "#7c3aed", color: "#ffffff" }}>
                      Get Started Free
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
