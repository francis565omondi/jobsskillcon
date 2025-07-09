'use client';

import React, { useEffect, useState } from 'react';
import { getAllCategories } from '@/lib/categoriesService';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Code, 
  Heart, 
  Hammer, 
  GraduationCap, 
  Utensils, 
  DollarSign, 
  Truck, 
  Headphones, 
  Sprout, 
  Sparkles,
  ArrowRight,
  TrendingUp,
  Users,
  Building,
  Activity,
  FlaskConical,
  Pill,
  Droplet,
  Globe,
  Database,
  Smartphone,
  Shield,
  Cpu,
  Zap,
  Wifi,
  BookOpen,
  Clipboard,
  Square,
  Phone,
  ShoppingBag,
  MessageSquare,
  MapPin,
  Calendar,
  Calculator,
  CreditCard,
  Car,
  Package,
  Eye,
  Clock,
  Star,
  Target,
  BarChart3,
  Briefcase,
  Search,
  Filter,
  Lock,
  Unlock,
  Plus,
  ExternalLink
} from 'lucide-react';
import Link from 'next/link';
import { CategoryNavbar } from '@/components/category-navbar';

// Add Category type
interface Category {
  id: string;
  slug: string;
  icon: string;
  name: string;
  description: string;
  stats: {
    totalJobs: number;
    companies: number;
    avgSalary: string | number;
  };
  subcategories: { name: string }[];
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllCategories()
      .then(setCategories)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center text-red-600">
          <AlertTriangle className="w-12 h-12 mx-auto mb-4" />
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const getIconComponent = (iconName: string) => {
    const icons: { [key: string]: React.ComponentType<any> } = {
      Code, Heart, Hammer, GraduationCap, Utensils, DollarSign, Truck, Headphones, 
      Sprout, Sparkles, ArrowRight, TrendingUp, Users, Building, Activity, FlaskConical,
      Pill, Droplet, Globe, Database, Smartphone, Shield, Cpu, Zap, Wifi, BookOpen,
      Clipboard, Square, Phone, ShoppingBag, MessageSquare, MapPin, Calendar,
      Calculator, CreditCard, Car, Package
    };
    return icons[iconName] || Code;
  };

  // Calculate dashboard stats
  const totalJobs = categories.reduce((total, category) => total + category.stats.totalJobs, 0);
  const totalCompanies = categories.reduce((total, category) => total + category.stats.companies, 0);
  const avgSalary = categories.reduce((total, category) => {
    const salary = typeof category.stats.avgSalary === 'string' 
      ? parseInt(category.stats.avgSalary.replace(/[^0-9]/g, '')) 
      : category.stats.avgSalary;
    return total + (salary || 0);
  }, 0) / categories.length;

  // Get trending categories (top 3 by job count)
  const trendingCategories = [...categories]
    .sort((a, b) => b.stats.totalJobs - a.stats.totalJobs)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <CategoryNavbar category={{ name: 'All Categories', slug: '' }} />
      
      {/* Dashboard Header */}
      <div className="pt-24 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-700 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-4xl font-bold mb-2">Job Categories Dashboard</h1>
                <p className="text-orange-100 text-lg">Explore opportunities across {categories.length} industries</p>
              </div>
              <div className="hidden md:flex items-center space-x-4">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
                  <Search className="w-4 h-4 mr-2" />
                  Advanced Search
                </Button>
                <Button className="bg-white text-orange-600 hover:bg-gray-100">
                  <Plus className="w-4 h-4 mr-2" />
                  Post a Job
                </Button>
              </div>
            </div>

            {/* Dashboard Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100 text-sm">Total Jobs</p>
                      <p className="text-3xl font-bold">{totalJobs.toLocaleString()}</p>
                    </div>
                    <Briefcase className="w-8 h-8 text-orange-200" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100 text-sm">Companies</p>
                      <p className="text-3xl font-bold">{totalCompanies.toLocaleString()}</p>
                    </div>
                    <Building className="w-8 h-8 text-orange-200" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100 text-sm">Categories</p>
                      <p className="text-3xl font-bold">{categories.length}</p>
                    </div>
                    <Target className="w-8 h-8 text-orange-200" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100 text-sm">Avg Salary</p>
                      <p className="text-3xl font-bold">KSh {Math.round(avgSalary).toLocaleString()}</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-orange-200" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column - Categories Grid */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
    <div>
                  <h2 className="text-2xl font-bold text-gray-900">All Categories</h2>
                  <p className="text-gray-600">Browse opportunities by industry</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                    <Eye className="w-3 h-3 mr-1" />
                    Public Preview
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map((category) => (
                  <Link key={category.id} href={`/jobs/categories/${category.slug}`}>
                    <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg cursor-pointer h-full bg-white">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                            {React.createElement(getIconComponent(category.icon), { size: 24, className: "text-white" })}
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary" className="text-sm bg-orange-100 text-orange-700 border-orange-200 mb-1">
                              {category.stats.totalJobs} jobs
                            </Badge>
                            <div className="text-xs text-gray-500">
                              {category.stats.companies} companies
                            </div>
                          </div>
                        </div>
                        
                        <CardTitle className="font-bold text-gray-900 mb-2 text-lg group-hover:text-orange-600 transition-colors">
                          {category.name}
                        </CardTitle>
                        
                        <CardDescription className="text-sm text-gray-600 mb-4 leading-relaxed">
                          {category.description}
                        </CardDescription>
                        
                        <div className="mb-4">
                          <div className="text-xs text-gray-500 mb-2">Popular roles:</div>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {category.subcategories.slice(0, 3).map((sub, index) => sub.name).join(', ')}
                            {category.subcategories.length > 3 && ` +${category.subcategories.length - 3} more`}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            <DollarSign className="w-3 h-3 inline mr-1" />
                            Avg: {category.stats.avgSalary}
                          </div>
                          <Button className="group-hover:bg-orange-600 transition-colors border-orange-200 text-orange-600 hover:bg-orange-50" variant="outline" size="sm">
                            Explore
                            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Column - Dashboard Sidebar */}
            <div className="space-y-6">
              
              {/* Trending Categories */}
              <Card className="bg-white border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-orange-600" />
                    Trending Categories
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {trendingCategories.map((category, index) => (
                    <div key={category.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        {React.createElement(getIconComponent(category.icon), { size: 16, className: "text-orange-600" })}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{category.name}</p>
                        <p className="text-xs text-gray-500">{category.stats.totalJobs} jobs</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        #{index + 1}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="bg-white border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-orange-600" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center py-8">
                    <Lock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-sm text-gray-500 mb-4">Sign up to see recent job postings and activity</p>
                    <Button size="sm" className="w-full">
                      <Unlock className="w-4 h-4 mr-2" />
                      Sign Up to View
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Market Insights */}
              <Card className="bg-white border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-orange-600" />
                    Market Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Highest Demand</span>
                      <span className="text-sm font-medium text-gray-900">Technology</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Avg Salary</span>
                      <span className="text-sm font-medium text-gray-900">KSh 85,000</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Growth Rate</span>
                      <span className="text-sm font-medium text-green-600">+12%</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <Button variant="outline" size="sm" className="w-full">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Full Report
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-white border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-gray-900">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Search className="w-4 h-4 mr-2" />
                    Search Jobs
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Filter className="w-4 h-4 mr-2" />
                    Advanced Filters
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Star className="w-4 h-4 mr-2" />
                    Save Search
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section (Keeping Original) */}
      <div className="bg-white border-t">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Three-Level Category Structure
              </h2>
              <p className="text-gray-600 text-lg">
                Our comprehensive system helps you find the perfect job match
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Level 1 */}
              <div className="text-center">
                <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Building size={32} className="text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Level 1: Industries</h3>
                <p className="text-gray-600">
                  Broad career fields like Technology, Healthcare, Construction, and more. 
                  Each industry represents a major sector of the economy.
                </p>
              </div>

              {/* Level 2 */}
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Level 2: Specializations</h3>
                <p className="text-gray-600">
                  Specific roles within each industry. For example, Technology includes 
                  Software Development, Web Development, Data Science, and more.
                </p>
              </div>

              {/* Level 3 */}
              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Code size={32} className="text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Level 3: Skills</h3>
                <p className="text-gray-600">
                  Required skills and technologies for each specialization. 
                  Perfect for AI matching and skill-based job recommendations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced CTA Section */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Access the Full Dashboard?
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              Sign up to unlock advanced features, real-time job alerts, and personalized recommendations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                <Link href="/auth/signup">Create Free Account</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
                <Link href="/jobs">Browse All Jobs</Link>
              </Button>
            </div>
            <div className="mt-6 text-sm text-orange-200">
              <p>✓ Free to sign up • ✓ No credit card required • ✓ Instant access</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 