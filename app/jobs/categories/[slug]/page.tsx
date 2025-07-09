'use client';

import React from 'react';
import { getCategoryBySlug, getAllCategories } from '@/lib/categories';
import { CategoryNavbar } from '@/components/category-navbar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Code, 
  Globe, 
  Database, 
  Smartphone, 
  Shield, 
  Cpu, 
  Zap, 
  Wifi,
  ArrowRight,
  Users,
  TrendingUp,
  Clock,
  Activity,
  FlaskConical,
  Pill,
  Heart,
  Droplet,
  Utensils,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Hammer,
  GraduationCap,
  DollarSign,
  Truck,
  Headphones,
  Sprout
} from 'lucide-react';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function CategoryPage({ params }: PageProps) {
  const { slug } = React.use(params);
  const category = getCategoryBySlug(slug);
  const allCategories = getAllCategories();
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  if (!category) {
  return (
      <div className="min-h-screen bg-gray-50">
        <CategoryNavbar category={category} />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Category Not Found</h1>
            <p className="text-gray-600 mb-8">The requested category could not be found.</p>
            <Button asChild>
              <a href="/jobs">Browse All Jobs</a>
            </Button>
          </div>
        </div>
    </div>
  );
}

  const getIconComponent = (iconName: string) => {
    const icons: { [key: string]: React.ComponentType<any> } = {
      Code,
      Globe,
      Database,
      Smartphone,
      Shield,
      Cpu,
      Zap,
      Wifi,
      Users,
      TrendingUp,
      Clock,
      Activity,
      FlaskConical,
      Pill,
      Heart,
      Droplet,
      Utensils,
      Sparkles,
      Hammer,
      GraduationCap,
      DollarSign,
      Truck,
      Headphones,
      Sprout
    };
    return icons[iconName] || Code;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <CategoryNavbar category={category} />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-600 via-orange-500 to-orange-700 text-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className={`p-4 rounded-full ${category.color} bg-opacity-20`}>
                {React.createElement(getIconComponent(category.icon), { 
                  size: 48, 
                  className: "text-white" 
                })}
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-6">{category.name}</h1>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              {category.description}
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">{category.stats.totalJobs}</div>
                <div className="text-orange-100">Total Jobs</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">{category.stats.companies}</div>
                <div className="text-orange-100">Companies</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">{category.stats.avgSalary}</div>
                <div className="text-orange-100">Avg. Salary</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content with Sidebar */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar - Category Dropdown */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Browse Categories</h3>
              
              {/* Dropdown Toggle */}
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg text-orange-700 font-medium hover:bg-orange-100 transition-colors"
              >
                <span className="flex items-center">
                  {React.createElement(getIconComponent(category.icon), { 
                    size: 20, 
                    className: "mr-2" 
                  })}
                  {category.name}
                </span>
                {isDropdownOpen ? (
                  <ChevronUp size={20} />
                ) : (
                  <ChevronDown size={20} />
                )}
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="mt-2 border border-gray-200 rounded-lg bg-white shadow-lg max-h-96 overflow-y-auto">
                  {allCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/jobs/categories/${cat.slug}`}
                      className={`flex items-center p-3 hover:bg-gray-50 transition-colors ${
                        cat.slug === slug ? 'bg-orange-50 border-l-4 border-orange-500' : ''
                      }`}
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <div className={`w-8 h-8 ${cat.color} rounded-lg flex items-center justify-center mr-3`}>
                        {React.createElement(getIconComponent(cat.icon), { 
                          size: 16, 
                          className: "text-white" 
                        })}
                      </div>
                      <div className="flex-1">
                        <div className={`font-medium ${cat.slug === slug ? 'text-orange-700' : 'text-gray-900'}`}>
                          {cat.name}
                        </div>
                        <div className="text-xs text-gray-500">{cat.stats.totalJobs} jobs</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Quick Stats</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Categories:</span>
                    <span className="font-medium">{allCategories.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Jobs:</span>
                    <span className="font-medium">{category.stats.totalJobs}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Companies:</span>
                    <span className="font-medium">{category.stats.companies}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="max-w-4xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Explore {category.name} Specializations
                </h2>
                <p className="text-gray-600 text-lg">
                  Discover the specific roles and skills within the {category.name.toLowerCase()} industry
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.subcategories.map((subcategory) => (
                  <Card key={subcategory.id} className="group hover:shadow-lg transition-all duration-300 border border-gray-200 shadow-sm bg-white hover:bg-gray-50">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="p-3 rounded-lg bg-orange-100">
                          {React.createElement(getIconComponent(subcategory.icon), { 
                            size: 24, 
                            className: "text-orange-600" 
                          })}
                        </div>
                        <Badge variant="secondary" className="text-sm">
                          {subcategory.count}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl group-hover:text-orange-600 transition-colors">
                        {subcategory.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        {subcategory.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      {/* Skills Section */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <Code size={16} className="mr-2" />
                          Key Skills
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {subcategory.skills.slice(0, 4).map((skill, index) => (
                                                    <Badge 
                          key={index} 
                          variant="outline" 
                          className="text-xs bg-gray-50 border-gray-200 text-gray-700"
                        >
                          {skill}
                        </Badge>
                          ))}
                          {subcategory.skills.length > 4 && (
                            <Badge variant="outline" className="text-xs">
                              +{subcategory.skills.length - 4} more
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <Button 
                        className="w-full group-hover:bg-orange-600 transition-colors border-gray-200 text-gray-700 hover:bg-gray-50"
                        variant="outline"
                      >
                        Explore Jobs
                        <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Overview Section */}
      <div className="bg-white border-t">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Essential Skills in {category.name}
            </h2>
            <p className="text-gray-600 mb-8">
              Master these key skills to excel in your {category.name.toLowerCase()} career
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {category.subcategories.slice(0, 8).flatMap(sub => sub.skills.slice(0, 2)).map((skill, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4 hover:bg-orange-50 transition-colors">
                  <div className="font-medium text-gray-900">{skill}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your {category.name} Career?
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              Browse thousands of {category.name.toLowerCase()} jobs and find your perfect match
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                Browse All Jobs
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
                Upload Your CV
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 