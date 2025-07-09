export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  stats: {
    totalJobs: string;
    companies: string;
    avgSalary: string;
  };
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  count: string;
  skills: string[];
}

export const jobCategories: Category[] = [
  {
    id: 'technology',
    name: 'Technology',
    slug: 'technology',
    description: 'Explore opportunities in software development, IT, data science, and digital innovation',
    icon: 'Code',
    color: 'bg-blue-500',
    stats: {
      totalJobs: '2,500+',
      companies: '150+',
      avgSalary: 'KSh 120,000+'
    },
    subcategories: [
      {
        id: 'software-development',
        name: 'Software Development',
        slug: 'software-development',
        description: 'Build applications and software solutions',
        icon: 'Code',
        count: '800+',
        skills: ['JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'Git', 'Agile']
      },
      {
        id: 'web-development',
        name: 'Web Development',
        slug: 'web-development',
        description: 'Create websites and web applications',
        icon: 'Globe',
        count: '400+',
        skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js', 'Django', 'WordPress', 'SEO']
      },
      {
        id: 'data-science',
        name: 'Data Science',
        slug: 'data-science',
        description: 'Analyze data and build predictive models',
        icon: 'Database',
        count: '300+',
        skills: ['Python', 'R', 'SQL', 'Machine Learning', 'Statistics', 'Tableau', 'Pandas', 'NumPy']
      },
      {
        id: 'mobile-development',
        name: 'Mobile Development',
        slug: 'mobile-development',
        description: 'Develop mobile applications for iOS and Android',
        icon: 'Smartphone',
        count: '250+',
        skills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'App Store', 'Google Play']
      },
      {
        id: 'cybersecurity',
        name: 'Cybersecurity',
        slug: 'cybersecurity',
        description: 'Protect systems and data from cyber threats',
        icon: 'Shield',
        count: '200+',
        skills: ['Network Security', 'Penetration Testing', 'Cryptography', 'SIEM', 'Compliance', 'Incident Response']
      },
      {
        id: 'devops',
        name: 'DevOps',
        slug: 'devops',
        description: 'Bridge development and operations for efficient deployment',
        icon: 'Cpu',
        count: '150+',
        skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Jenkins', 'Terraform', 'Linux', 'Monitoring']
      },
      {
        id: 'ai-ml',
        name: 'AI/Machine Learning',
        slug: 'ai-ml',
        description: 'Develop intelligent systems and algorithms',
        icon: 'Zap',
        count: '200+',
        skills: ['TensorFlow', 'PyTorch', 'Deep Learning', 'NLP', 'Computer Vision', 'Neural Networks', 'Scikit-learn']
      },
      {
        id: 'network-engineering',
        name: 'Network Engineering',
        slug: 'network-engineering',
        description: 'Design and maintain network infrastructure',
        icon: 'Wifi',
        count: '100+',
        skills: ['Cisco', 'Network Protocols', 'Routing', 'Switching', 'Firewalls', 'VPN', 'Network Security']
      }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    slug: 'healthcare',
    description: 'Join the healthcare industry and make a difference in people\'s lives',
    icon: 'Heart',
    color: 'bg-red-500',
    stats: {
      totalJobs: '900+',
      companies: '80+',
      avgSalary: 'KSh 80,000+'
    },
    subcategories: [
      {
        id: 'nursing',
        name: 'Nursing',
        slug: 'nursing',
        description: 'Provide patient care and support',
        icon: 'Heart',
        count: '300+',
        skills: ['Patient Care', 'Medical Procedures', 'Health Assessment', 'Medication Administration', 'Critical Care']
      },
      {
        id: 'medical-assistant',
        name: 'Medical Assistant',
        slug: 'medical-assistant',
        description: 'Support healthcare professionals in clinical settings',
        icon: 'Activity',
        count: '200+',
        skills: ['Patient Intake', 'Vital Signs', 'Medical Records', 'Phlebotomy', 'Clinical Procedures']
      },
      {
        id: 'lab-technician',
        name: 'Lab Technician',
        slug: 'lab-technician',
        description: 'Perform laboratory tests and analyze samples',
        icon: 'FlaskConical',
        count: '150+',
        skills: ['Laboratory Procedures', 'Sample Analysis', 'Quality Control', 'Equipment Maintenance', 'Data Recording']
      },
      {
        id: 'pharmacist',
        name: 'Pharmacist',
        slug: 'pharmacist',
        description: 'Dispense medications and provide pharmaceutical care',
        icon: 'Pill',
        count: '100+',
        skills: ['Medication Review', 'Drug Interactions', 'Prescription Dispensing', 'Patient Counseling', 'Pharmacy Law']
      },
      {
        id: 'counselor',
        name: 'Counselor',
        slug: 'counselor',
        description: 'Provide mental health support and guidance',
        icon: 'Heart',
        count: '80+',
        skills: ['Therapeutic Techniques', 'Active Listening', 'Crisis Intervention', 'Mental Health Assessment', 'Treatment Planning']
      }
    ]
  },
  {
    id: 'construction',
    name: 'Construction',
    slug: 'construction',
    description: 'Build the infrastructure of tomorrow with hands-on construction work',
    icon: 'Hammer',
    color: 'bg-orange-500',
    stats: {
      totalJobs: '1,800+',
      companies: '120+',
      avgSalary: 'KSh 70,000+'
    },
    subcategories: [
      {
        id: 'carpentry',
        name: 'Carpentry',
        slug: 'carpentry',
        description: 'Work with wood to create structures and furniture',
        icon: 'Hammer',
        count: '400+',
        skills: ['Woodworking', 'Blueprint Reading', 'Power Tools', 'Framing', 'Finishing', 'Safety Protocols']
      },
      {
        id: 'electrical',
        name: 'Electrical',
        slug: 'electrical',
        description: 'Install and maintain electrical systems',
        icon: 'Zap',
        count: '350+',
        skills: ['Electrical Wiring', 'Circuit Installation', 'Troubleshooting', 'Safety Standards', 'Code Compliance']
      },
      {
        id: 'plumbing',
        name: 'Plumbing',
        slug: 'plumbing',
        description: 'Install and repair plumbing systems',
        icon: 'Droplet',
        count: '300+',
        skills: ['Pipe Installation', 'Fixture Repair', 'Water Systems', 'Drainage', 'Code Compliance']
      },
      {
        id: 'masonry',
        name: 'Masonry',
        slug: 'masonry',
        description: 'Work with brick, stone, and concrete',
        icon: 'Square',
        count: '250+',
        skills: ['Brick Laying', 'Concrete Work', 'Stone Masonry', 'Mortar Mixing', 'Structural Integrity']
      },
      {
        id: 'project-management',
        name: 'Project Management',
        slug: 'project-management',
        description: 'Oversee construction projects from start to finish',
        icon: 'Clipboard',
        count: '200+',
        skills: ['Project Planning', 'Budget Management', 'Team Leadership', 'Timeline Coordination', 'Quality Control']
      }
    ]
  },
  {
    id: 'education',
    name: 'Education',
    slug: 'education',
    description: 'Shape the future by educating and inspiring the next generation',
    icon: 'GraduationCap',
    color: 'bg-indigo-500',
    stats: {
      totalJobs: '600+',
      companies: '50+',
      avgSalary: 'KSh 60,000+'
    },
    subcategories: [
      {
        id: 'teaching',
        name: 'Teaching',
        slug: 'teaching',
        description: 'Educate students in various subjects and grade levels',
        icon: 'BookOpen',
        count: '300+',
        skills: ['Curriculum Development', 'Classroom Management', 'Student Assessment', 'Lesson Planning', 'Educational Technology']
      },
      {
        id: 'training',
        name: 'Training',
        slug: 'training',
        description: 'Provide professional development and skill training',
        icon: 'Users',
        count: '150+',
        skills: ['Instructional Design', 'Adult Learning', 'Training Delivery', 'Assessment Methods', 'Learning Management Systems']
      },
      {
        id: 'administration',
        name: 'Administration',
        slug: 'administration',
        description: 'Manage educational institutions and programs',
        icon: 'Building',
        count: '100+',
        skills: ['School Management', 'Policy Development', 'Budget Planning', 'Staff Supervision', 'Student Services']
      },
      {
        id: 'counseling',
        name: 'Counseling',
        slug: 'counseling',
        description: 'Provide academic and career guidance to students',
        icon: 'Heart',
        count: '50+',
        skills: ['Academic Advising', 'Career Planning', 'Student Support', 'Crisis Intervention', 'Parent Communication']
      }
    ]
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    slug: 'hospitality',
    description: 'Deliver exceptional guest experiences in hotels, restaurants, and tourism',
    icon: 'Utensils',
    color: 'bg-green-500',
    stats: {
      totalJobs: '1,200+',
      companies: '90+',
      avgSalary: 'KSh 50,000+'
    },
    subcategories: [
      {
        id: 'hotel-management',
        name: 'Hotel Management',
        slug: 'hotel-management',
        description: 'Manage hotel operations and guest services',
        icon: 'Building',
        count: '300+',
        skills: ['Guest Services', 'Front Desk Operations', 'Housekeeping Management', 'Revenue Management', 'Customer Service']
      },
      {
        id: 'restaurant-service',
        name: 'Restaurant Service',
        slug: 'restaurant-service',
        description: 'Provide dining experiences in restaurants and cafes',
        icon: 'Utensils',
        count: '400+',
        skills: ['Food Service', 'Customer Service', 'Menu Knowledge', 'Wine Service', 'Point of Sale Systems']
      },
      {
        id: 'cooking',
        name: 'Cooking',
        slug: 'cooking',
        description: 'Prepare delicious meals in various culinary settings',
        icon: 'Utensils',
        count: '250+',
        skills: ['Food Preparation', 'Kitchen Safety', 'Menu Planning', 'Food Costing', 'Culinary Techniques']
      },
      {
        id: 'tourism',
        name: 'Tourism',
        slug: 'tourism',
        description: 'Guide visitors and manage tourism experiences',
        icon: 'MapPin',
        count: '150+',
        skills: ['Tour Guiding', 'Customer Service', 'Local Knowledge', 'Safety Procedures', 'Cultural Awareness']
      },
      {
        id: 'event-planning',
        name: 'Event Planning',
        slug: 'event-planning',
        description: 'Coordinate and manage special events and celebrations',
        icon: 'Calendar',
        count: '100+',
        skills: ['Event Coordination', 'Vendor Management', 'Budget Planning', 'Timeline Management', 'Client Communication']
      }
    ]
  },
  {
    id: 'finance',
    name: 'Finance',
    slug: 'finance',
    description: 'Manage money, investments, and financial planning for individuals and businesses',
    icon: 'DollarSign',
    color: 'bg-emerald-500',
    stats: {
      totalJobs: '800+',
      companies: '70+',
      avgSalary: 'KSh 100,000+'
    },
    subcategories: [
      {
        id: 'accounting',
        name: 'Accounting',
        slug: 'accounting',
        description: 'Manage financial records and transactions',
        icon: 'Calculator',
        count: '300+',
        skills: ['Bookkeeping', 'Financial Reporting', 'Tax Preparation', 'Auditing', 'Accounting Software']
      },
      {
        id: 'banking',
        name: 'Banking',
        slug: 'banking',
        description: 'Provide banking services and financial products',
        icon: 'CreditCard',
        count: '250+',
        skills: ['Customer Service', 'Loan Processing', 'Risk Assessment', 'Financial Products', 'Regulatory Compliance']
      },
      {
        id: 'investment',
        name: 'Investment',
        slug: 'investment',
        description: 'Manage investments and provide financial advice',
        icon: 'TrendingUp',
        count: '150+',
        skills: ['Portfolio Management', 'Market Analysis', 'Risk Management', 'Financial Planning', 'Investment Strategies']
      },
      {
        id: 'insurance',
        name: 'Insurance',
        slug: 'insurance',
        description: 'Provide insurance coverage and risk management',
        icon: 'Shield',
        count: '100+',
        skills: ['Policy Underwriting', 'Claims Processing', 'Risk Assessment', 'Customer Service', 'Insurance Products']
      }
    ]
  },
  {
    id: 'transportation',
    name: 'Transportation',
    slug: 'transportation',
    description: 'Keep people and goods moving with transportation and logistics services',
    icon: 'Truck',
    color: 'bg-purple-500',
    stats: {
      totalJobs: '750+',
      companies: '60+',
      avgSalary: 'KSh 65,000+'
    },
    subcategories: [
      {
        id: 'driving',
        name: 'Driving',
        slug: 'driving',
        description: 'Transport passengers and goods safely',
        icon: 'Car',
        count: '400+',
        skills: ['Safe Driving', 'Route Planning', 'Vehicle Maintenance', 'Customer Service', 'Traffic Laws']
      },
      {
        id: 'logistics',
        name: 'Logistics',
        slug: 'logistics',
        description: 'Coordinate the movement and storage of goods',
        icon: 'Package',
        count: '200+',
        skills: ['Supply Chain Management', 'Inventory Control', 'Warehouse Operations', 'Transportation Planning', 'Cost Optimization']
      },
      {
        id: 'delivery',
        name: 'Delivery',
        slug: 'delivery',
        description: 'Deliver packages and goods to customers',
        icon: 'Truck',
        count: '150+',
        skills: ['Route Optimization', 'Package Handling', 'Customer Service', 'Time Management', 'Safety Procedures']
      }
    ]
  },
  {
    id: 'customer-service',
    name: 'Customer Service',
    slug: 'customer-service',
    description: 'Provide excellent support and assistance to customers',
    icon: 'Headphones',
    color: 'bg-pink-500',
    stats: {
      totalJobs: '500+',
      companies: '40+',
      avgSalary: 'KSh 45,000+'
    },
    subcategories: [
      {
        id: 'call-center',
        name: 'Call Center',
        slug: 'call-center',
        description: 'Handle customer inquiries and support via phone',
        icon: 'Phone',
        count: '250+',
        skills: ['Phone Etiquette', 'Problem Solving', 'Customer Support', 'Call Management', 'Product Knowledge']
      },
      {
        id: 'retail',
        name: 'Retail',
        slug: 'retail',
        description: 'Assist customers in retail environments',
        icon: 'ShoppingBag',
        count: '200+',
        skills: ['Sales Techniques', 'Product Knowledge', 'Customer Assistance', 'Cash Handling', 'Inventory Management']
      },
      {
        id: 'online-support',
        name: 'Online Support',
        slug: 'online-support',
        description: 'Provide customer support through digital channels',
        icon: 'MessageSquare',
        count: '50+',
        skills: ['Written Communication', 'Chat Support', 'Email Support', 'Social Media', 'Technical Support']
      }
    ]
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    slug: 'agriculture',
    description: 'Contribute to food production and sustainable farming practices',
    icon: 'Sprout',
    color: 'bg-lime-500',
    stats: {
      totalJobs: '400+',
      companies: '30+',
      avgSalary: 'KSh 55,000+'
    },
    subcategories: [
      {
        id: 'farming',
        name: 'Farming',
        slug: 'farming',
        description: 'Cultivate crops and manage agricultural operations',
        icon: 'Sprout',
        count: '200+',
        skills: ['Crop Management', 'Soil Science', 'Irrigation Systems', 'Pest Control', 'Harvesting Techniques']
      },
      {
        id: 'livestock',
        name: 'Livestock',
        slug: 'livestock',
        description: 'Care for animals and manage livestock operations',
        icon: 'Heart',
        count: '150+',
        skills: ['Animal Care', 'Veterinary Support', 'Feed Management', 'Breeding Programs', 'Health Monitoring']
      },
      {
        id: 'agribusiness',
        name: 'Agribusiness',
        slug: 'agribusiness',
        description: 'Manage agricultural business operations',
        icon: 'TrendingUp',
        count: '50+',
        skills: ['Business Management', 'Market Analysis', 'Supply Chain', 'Financial Planning', 'Agricultural Technology']
      }
    ]
  },
  {
    id: 'cleaning-maintenance',
    name: 'Cleaning & Maintenance',
    slug: 'cleaning-maintenance',
    description: 'Keep spaces clean, safe, and well-maintained',
    icon: 'Sparkles',
    color: 'bg-gray-500',
    stats: {
      totalJobs: '300+',
      companies: '25+',
      avgSalary: 'KSh 40,000+'
    },
    subcategories: [
      {
        id: 'cleaning',
        name: 'Cleaning',
        slug: 'cleaning',
        description: 'Maintain cleanliness in various environments',
        icon: 'Sparkles',
        count: '200+',
        skills: ['Cleaning Techniques', 'Chemical Safety', 'Equipment Operation', 'Time Management', 'Quality Standards']
      },
      {
        id: 'maintenance',
        name: 'Maintenance',
        slug: 'maintenance',
        description: 'Repair and maintain equipment and facilities',
        icon: 'Wrench',
        count: '100+',
        skills: ['Equipment Repair', 'Preventive Maintenance', 'Troubleshooting', 'Safety Procedures', 'Technical Documentation']
      }
    ]
  }
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return jobCategories.find(category => category.slug === slug);
}

export function getSubcategoryBySlug(categorySlug: string, subcategorySlug: string): Subcategory | undefined {
  const category = getCategoryBySlug(categorySlug);
  return category?.subcategories.find(sub => sub.slug === subcategorySlug);
}

export function getAllCategories(): Category[] {
  return jobCategories;
}

export function getCategoryStats() {
  const totalJobs = jobCategories.reduce((sum, cat) => {
    const jobCount = parseInt(cat.stats.totalJobs.replace(/\D/g, ''));
    return sum + jobCount;
  }, 0);

  const totalCompanies = jobCategories.reduce((sum, cat) => {
    const companyCount = parseInt(cat.stats.companies.replace(/\D/g, ''));
    return sum + companyCount;
  }, 0);

  return {
    totalCategories: jobCategories.length,
    totalJobs: `${totalJobs.toLocaleString()}+`,
    totalCompanies: `${totalCompanies.toLocaleString()}+`
  };
} 