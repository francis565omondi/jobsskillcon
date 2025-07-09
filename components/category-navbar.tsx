"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { Menu, X, Code, ArrowLeft } from "lucide-react"
import { usePathname } from "next/navigation"

export function CategoryNavbar({ category }: { category: { name: string, slug: string } | null }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  // Handle case when category is null/undefined
  if (!category) {
    return (
      <header className="fixed top-0 left-0 right-0 z-[9999] bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm" style={{minHeight: '64px'}}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Logo on far left */}
            <div className="flex items-center">
              <div className="hidden sm:block">
                <Logo />
              </div>
              <div className="flex items-center space-x-2 sm:hidden">
                <Code className="h-6 w-6 text-orange-600" />
                <span className="font-bold text-orange-600">Category Not Found</span>
              </div>
            </div>

            {/* Right side: Back button and Auth buttons */}
            <div className="flex items-center space-x-3">
              {/* Back Button */}
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-orange-600 hover:bg-orange-50 rounded-xl"
                asChild
              >
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Link>
              </Button>

              {/* Desktop Auth Buttons */}
              <div className="hidden lg:flex items-center space-x-3">
                <Button 
                  variant="outline" 
                  className="border-orange-600 text-orange-600 hover:bg-orange-50 rounded-xl" 
                  asChild
                >
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button 
                  className="bg-orange-600 text-white hover:bg-orange-700 rounded-xl" 
                  asChild
                >
                  <Link href="/auth/signup">Sign Up</Link>
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <div className="lg:hidden">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="rounded-xl text-orange-600 hover:bg-orange-50"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5 sm:h-6 sm:w-6" />
                  ) : (
                    <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
              <nav className="flex flex-col space-y-3 pt-4">
                <div className="flex flex-col space-y-2 pt-2 border-t border-gray-200">
                  <Button 
                    variant="outline" 
                    className="border-orange-600 text-orange-600 hover:bg-orange-50 rounded-xl" 
                    asChild
                  >
                    <Link href="/auth/login" onClick={() => setIsMobileMenuOpen(false)}>
                      Login
                    </Link>
                  </Button>
                  <Button 
                    className="bg-orange-600 text-white hover:bg-orange-700 rounded-xl" 
                    asChild
                  >
                    <Link href="/auth/signup" onClick={() => setIsMobileMenuOpen(false)}>
                      Sign Up
                    </Link>
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    )
  }

  const navItems = [
    { href: "/jobs/categories", label: "All Categories" },
    { href: `/jobs/categories/${category.slug}`, label: category.name },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-[9999] bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm" style={{minHeight: '64px'}}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Logo on far left */}
          <div className="flex items-center">
            <div className="hidden sm:block">
              <Logo />
            </div>
            <div className="flex items-center space-x-2 sm:hidden">
              <Code className="h-6 w-6 text-orange-600" />
              <span className="font-bold text-orange-600">{category.name} Jobs</span>
            </div>
          </div>

          {/* Desktop Navigation - Center */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium transition-colors ${
                  pathname === item.href
                    ? "text-orange-600 font-semibold"
                    : "text-slate-700 hover:text-orange-600"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side: Back button and Auth buttons */}
          <div className="flex items-center space-x-3">
            {/* Back Button */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-orange-600 hover:bg-orange-50 rounded-xl"
              asChild
            >
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Link>
            </Button>

            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              <Button 
                variant="outline" 
                className="border-orange-600 text-orange-600 hover:bg-orange-50 rounded-xl" 
                asChild
              >
                <Link href="/auth/login">Login</Link>
              </Button>
              <Button 
                className="bg-orange-600 text-white hover:bg-orange-700 rounded-xl" 
                asChild
              >
                <Link href="/auth/signup">Sign Up</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Button 
                variant="ghost" 
                size="sm" 
                className="rounded-xl text-orange-600 hover:bg-orange-50"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5 sm:h-6 sm:w-6" />
                ) : (
                  <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-3 pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-2 transition-colors ${
                    pathname === item.href
                      ? "text-orange-600 font-semibold"
                      : "text-slate-700 hover:text-orange-600"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-2 border-t border-gray-200">
                <Button 
                  variant="outline" 
                  className="border-orange-600 text-orange-600 hover:bg-orange-50 rounded-xl" 
                  asChild
                >
                  <Link href="/auth/login" onClick={() => setIsMobileMenuOpen(false)}>
                    Login
                  </Link>
                </Button>
                <Button 
                  className="bg-orange-600 text-white hover:bg-orange-700 rounded-xl" 
                  asChild
                >
                  <Link href="/auth/signup" onClick={() => setIsMobileMenuOpen(false)}>
                    Sign Up
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
} 