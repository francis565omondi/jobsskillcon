# Job Category Structure Documentation

## Overview

SkillConnect implements a comprehensive three-level job category system designed to help job seekers and employers find the perfect matches efficiently.

## Three-Level Structure

### 🔹 Level 1: Main Categories (Industries)
These are broad career fields representing major sectors of the economy.

**Available Industries:**
- **Technology** - Software development, IT, data science, digital innovation
- **Healthcare** - Medical services, nursing, pharmaceutical care
- **Construction** - Building, infrastructure, project management
- **Education** - Teaching, training, administration, counseling
- **Hospitality** - Hotels, restaurants, tourism, event planning
- **Finance** - Banking, accounting, investment, insurance
- **Transportation** - Driving, logistics, delivery services
- **Customer Service** - Call centers, retail, online support
- **Agriculture** - Farming, livestock, agribusiness
- **Cleaning & Maintenance** - Cleaning services, equipment maintenance

### 🔹 Level 2: Subcategories (Roles/Specialties)
Each main category contains specific roles and specializations.

**Example for Technology:**
- Software Development (800+ jobs)
- Web Development (400+ jobs)
- Data Science (300+ jobs)
- Mobile Development (250+ jobs)
- Cybersecurity (200+ jobs)
- DevOps (150+ jobs)
- AI/Machine Learning (200+ jobs)
- Network Engineering (100+ jobs)

**Example for Healthcare:**
- Nursing (300+ jobs)
- Medical Assistant (200+ jobs)
- Lab Technician (150+ jobs)
- Pharmacist (100+ jobs)
- Counselor (80+ jobs)

### 🔹 Level 3: Skills/Keywords
Each subcategory includes relevant skills and technologies for AI matching and filtering.

**Example for Web Development:**
- HTML, CSS, JavaScript
- React, Vue.js, Django
- WordPress, SEO

**Example for Data Science:**
- Python, R, SQL
- Machine Learning, Statistics
- Tableau, Pandas, NumPy

## Implementation Details

### File Structure
```
lib/
├── categories.ts          # Main category definitions and interfaces
├── categoriesService.ts   # Service functions for category operations
└── jobsService.ts         # Job-related services

app/jobs/categories/
├── page.tsx              # Categories overview page
└── [slug]/
    └── page.tsx          # Individual category detail page
```

### Data Structure

```typescript
interface Category {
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

interface Subcategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  count: string;
  skills: string[];
}
```

### Key Functions

- `getAllCategories()` - Returns all main categories
- `getCategoryBySlug(slug)` - Returns specific category by slug
- `getSubcategoryBySlug(categorySlug, subcategorySlug)` - Returns specific subcategory
- `getCategoryStats()` - Returns aggregated statistics

## Benefits

### For Job Seekers
1. **Clear Career Paths** - Understand progression within industries
2. **Skill Development** - Identify required skills for specific roles
3. **Targeted Search** - Find jobs matching exact specializations
4. **Market Insights** - View job counts and salary ranges

### For Employers
1. **Precise Targeting** - Post jobs in specific subcategories
2. **Skill Matching** - Find candidates with exact skill requirements
3. **Market Analysis** - Understand demand in different specializations
4. **Efficient Hiring** - Reduce time-to-hire with better matching

### For AI Matching
1. **Granular Matching** - Match candidates to specific roles
2. **Skill-Based Filtering** - Filter by exact skill requirements
3. **Industry Context** - Understand career progression patterns
4. **Market Intelligence** - Track demand across specializations

## Usage Examples

### Browse All Categories
```typescript
import { getAllCategories } from '@/lib/categories';

const categories = getAllCategories();
// Returns array of all 10 main categories
```

### Get Technology Category
```typescript
import { getCategoryBySlug } from '@/lib/categories';

const techCategory = getCategoryBySlug('technology');
// Returns Technology category with 8 subcategories
```

### Get Web Development Subcategory
```typescript
import { getSubcategoryBySlug } from '@/lib/categories';

const webDev = getSubcategoryBySlug('technology', 'web-development');
// Returns Web Development with skills: HTML, CSS, JavaScript, etc.
```

## Future Enhancements

1. **Dynamic Categories** - Admin panel to add/modify categories
2. **Skill Weighting** - Prioritize skills based on job requirements
3. **Cross-Category Skills** - Identify transferable skills
4. **Market Trends** - Track category growth and demand
5. **Personalized Recommendations** - AI-powered category suggestions

## Statistics

- **10 Main Industries** covering major economic sectors
- **50+ Subcategories** providing specialized role definitions
- **200+ Skills** for precise matching and filtering
- **5,000+ Jobs** across all categories
- **500+ Companies** actively hiring

This structure provides a comprehensive foundation for job matching, career development, and market analysis in the Kenyan job market. 