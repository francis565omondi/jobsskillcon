"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Network, MessageCircle, Home, Briefcase, User, Settings, Bell, FileText } from "lucide-react"
import Link from "next/link"

interface FooterProps {
  variant?: 'public' | 'auth' | 'dashboard' | 'legal'
  userRole?: 'seeker' | 'employer' | 'admin'
}

export function Footer({ variant = 'public', userRole }: FooterProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUserRole, setCurrentUserRole] = useState<string | null>(null)

  useEffect(() => {
    const session = localStorage.getItem("skillconnect_session")
    if (session) {
      const sessionData = JSON.parse(session)
      setIsLoggedIn(sessionData.isLoggedIn)
      setCurrentUserRole(sessionData.role)
    }
  }, [])

  const getDashboardLink = (role: string) => {
    if (!isLoggedIn) {
      return "/auth/signup"
    }
    return role === "employer" ? "/dashboard/employer" : "/dashboard/seeker"
  }

  const getProfileLink = (role: string) => {
    if (!isLoggedIn) {
      return "/auth/login"
    }
    return role === "employer" ? "/dashboard/employer/profile" : "/dashboard/seeker/profile"
  }

  // Auth Footer - Simple with logo and copyright
  if (variant === 'auth') {
    return (
      <footer className="bg-black text-white border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center space-y-4">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <Network className="w-4 h-4 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                  SkillConnect
                </span>
                <span className="text-xs text-gray-400">Kenya Jobs Marketplace</span>
              </div>
            </Link>
            
            {/* Copyright */}
            <div className="text-center">
              <p className="text-sm text-gray-400">© 2025 SkillConnect. All rights reserved.</p>
              <p className="text-xs text-gray-500 mt-1">By Blessed Adventures</p>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  // Dashboard Footer - Simple with quick links
  if (variant === 'dashboard') {
    const dashboardLinks = {
      seeker: [
        { href: "/dashboard/seeker", label: "Dashboard", icon: Home },
        { href: "/dashboard/seeker/applications", label: "Applications", icon: FileText },
        { href: "/dashboard/seeker/saved-jobs", label: "Saved Jobs", icon: Briefcase },
        { href: "/dashboard/seeker/profile", label: "Profile", icon: User },
        { href: "/dashboard/seeker/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/seeker/settings", label: "Settings", icon: Settings },
      ],
      employer: [
        { href: "/dashboard/employer", label: "Dashboard", icon: Home },
        { href: "/dashboard/employer/jobs", label: "My Jobs", icon: Briefcase },
        { href: "/dashboard/employer/applicants", label: "Applicants", icon: User },
        { href: "/dashboard/employer/profile", label: "Profile", icon: User },
        { href: "/dashboard/employer/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/employer/settings", label: "Settings", icon: Settings },
      ],
      admin: [
        { href: "/dashboard/admin", label: "Dashboard", icon: Home },
        { href: "/dashboard/admin/users", label: "Users", icon: User },
        { href: "/dashboard/admin/jobs", label: "Jobs", icon: Briefcase },
        { href: "/dashboard/admin/analytics", label: "Analytics", icon: Settings },
        { href: "/dashboard/admin/settings", label: "Settings", icon: Settings },
      ]
    }

    const currentLinks = dashboardLinks[userRole || 'seeker'] || dashboardLinks.seeker

    return (
      <footer className="bg-black text-white border-t border-gray-800 w-full">
        <div className="w-full px-4 py-6">
          <div className="flex flex-col items-center space-y-6">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <Network className="w-4 h-4 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                  SkillConnect
                </span>
                <span className="text-xs text-gray-400">Kenya Jobs Marketplace</span>
              </div>
            </Link>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-4">
              {currentLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center space-x-2 text-sm text-gray-400 hover:text-orange-500 transition-colors px-3 py-2 rounded-lg hover:bg-gray-900"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{link.label}</span>
                  </Link>
                )
              })}
            </div>
            
            {/* Copyright */}
            <div className="text-center">
              <p className="text-sm text-gray-400">© 2025 SkillConnect. All rights reserved.</p>
              <div className="flex justify-center space-x-4 mt-2">
                <Link href="/privacy" className="text-xs text-gray-500 hover:text-orange-500 transition-colors">
                  Privacy
                </Link>
                <Link href="/terms" className="text-xs text-gray-500 hover:text-orange-500 transition-colors">
                  Terms
                </Link>
                <Link href="/contact" className="text-xs text-gray-500 hover:text-orange-500 transition-colors">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  // Legal Footer - Simple with logo, legal links, and copyright
  if (variant === 'legal') {
    return (
      <footer className="bg-black text-white border-t border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center space-y-6">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <Network className="w-4 h-4 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                  SkillConnect
                </span>
                <span className="text-xs text-gray-400">Kenya Jobs Marketplace</span>
              </div>
            </Link>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/terms" className="text-sm text-gray-400 hover:text-orange-500 transition-colors font-medium">
                Terms of Service
              </Link>
              <Link href="/privacy" className="text-sm text-gray-400 hover:text-orange-500 transition-colors font-medium">
                Privacy Policy
              </Link>
              <Link href="/cookies" className="text-sm text-gray-400 hover:text-orange-500 transition-colors font-medium">
                Cookie Policy
              </Link>
              <Link href="/data-deletion" className="text-sm text-gray-400 hover:text-orange-500 transition-colors font-medium">
                Data Deletion
              </Link>
            </div>

            {/* Contact Information */}
            <div className="text-center">
              <p className="text-sm text-gray-400 mb-2">Need help? Contact our legal team</p>
              <Link href="/contact" className="text-sm text-orange-500 hover:text-orange-400 transition-colors font-medium">
                Contact Us
              </Link>
            </div>
            
            {/* Copyright */}
            <div className="text-center border-t border-gray-800 pt-4 w-full">
              <p className="text-sm text-gray-400">© 2025 SkillConnect. All rights reserved.</p>
              <p className="text-xs text-gray-500 mt-1">By Blessed Adventures</p>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  // Public Footer - Full featured (existing implementation)
  return (
    <footer className="bg-black text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-3 mb-4 sm:mb-6 group">
              <div className="relative">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <Network className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full border-2 border-black"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold text-white group-hover:text-orange-400 transition-colors">
                  SkillConnect
                </span>
                <span className="text-xs text-gray-400 hidden sm:block">Kenya Jobs Marketplace</span>
              </div>
            </Link>
            <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6 leading-relaxed">
              Connecting talented professionals with amazing opportunities. Your next career move starts here.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <a 
                href="https://www.facebook.com/francislyric1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-600 rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors cursor-pointer group"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://x.com/FrancisOmo25861" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-600 rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors cursor-pointer group"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://www.linkedin.com/in/otieno-francis-69a49b235/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-600 rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors cursor-pointer group"
                aria-label="Follow us on LinkedIn"
              >
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://www.instagram.com/francislyric1/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-600 rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors cursor-pointer group"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* For Job Seekers */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">For Job Seekers</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href="/jobs" className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link 
                  href={isLoggedIn ? "/dashboard/seeker/profile" : "/auth/signup"} 
                  className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors"
                >
                  {isLoggedIn ? "My Profile" : "Create Profile"}
                </Link>
              </li>
              <li>
                <Link 
                  href={getDashboardLink("seeker")} 
                  className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors"
                >
                  {isLoggedIn && currentUserRole === "seeker" ? "Job Seeker Dashboard" : "Job Seeker Dashboard"}
                </Link>
              </li>
              <li>
                <Link href="/career-advice" className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors">
                  Career Advice
                </Link>
              </li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">For Employers</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link 
                  href={isLoggedIn && currentUserRole === "employer" ? "/dashboard/employer/jobs" : "/auth/signup"} 
                  className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors"
                >
                  Post a Job
                </Link>
              </li>
              <li>
                <Link 
                  href={getDashboardLink("employer")} 
                  className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors"
                >
                  {isLoggedIn && currentUserRole === "employer" ? "Employer Dashboard" : "Employer Dashboard"}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link 
                  href={isLoggedIn && currentUserRole === "employer" ? "/dashboard/employer/applicants" : "/auth/signup"} 
                  className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors"
                >
                  Search Talent
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Contact Us</h3>
            <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                </div>
                <a href="mailto:skillconnect2025@gmail.com" className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors font-semibold">skillconnect2025@gmail.com</a>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                </div>
                <a href="tel:+254111701308" className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors font-semibold">+254111701308</a>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                </div>
                <span className="text-sm sm:text-base text-gray-400">Nairobi, Kenya</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                </div>
                <a href="https://wa.me/254111701308" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base text-gray-400 hover:text-orange-500 transition-colors font-semibold">WhatsApp</a>
              </div>
            </div>
            <div>
              <p className="text-sm sm:text-base text-gray-400 mb-3">Subscribe to job alerts</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  placeholder="Your email"
                  className="bg-gray-900 border-gray-800 text-white placeholder:text-gray-500 text-sm"
                />
                <Button className="bg-orange-600 hover:bg-orange-700 text-white text-sm whitespace-nowrap">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-center sm:text-left">
              <p className="text-xs sm:text-sm text-gray-400">© 2025 SkillConnect. All rights reserved.</p>
              <p className="text-xs text-gray-500 mt-1">Last updated: July 10, 2025</p>
              <p className="text-xs text-gray-500 mt-1">By Blessed Adventures</p>
              <a href="mailto:skillconnect2025@gmail.com" className="text-xs text-gray-400 mt-1 hover:text-orange-500 font-semibold transition-colors">Contact: skillconnect2025@gmail.com</a>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6">
              <Link href="/privacy" className="text-xs sm:text-sm text-gray-400 hover:text-orange-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-xs sm:text-sm text-gray-400 hover:text-orange-500 transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-xs sm:text-sm text-gray-400 hover:text-orange-500 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp link style override */}
      {/* Removed custom WhatsApp color override for consistency */}
    </footer>
  )
}
