# Footer Types Guide

SkillConnect now supports different footer types for different sections of the application to provide a better user experience and maintain consistency across different contexts.

## Footer Variants

### 1. Public Footer (`variant="public"`)
**Used for:** Public pages, landing pages, job listings, about pages, contact pages, legal pages
**Features:**
- Full-featured footer with all sections
- Brand section with logo and social media links
- "For Job Seekers" and "For Employers" sections
- Contact information and newsletter subscription
- Comprehensive bottom footer with legal links
- Dark theme (black background)

**Example Usage:**
```tsx
<Footer variant="public" />
```

### 2. Auth Footer (`variant="auth"`)
**Used for:** Login, signup, forgot password, reset password, email verification pages
**Features:**
- Minimal design with just logo and copyright
- Light theme (gray background)
- Centered layout
- Clean and distraction-free for authentication flows

**Example Usage:**
```tsx
<Footer variant="auth" />
```

### 3. Dashboard Footer (`variant="dashboard"`)
**Used for:** All dashboard pages (seeker, employer, admin)
**Features:**
- Quick navigation links specific to user role
- Functional links to dashboard sections
- Light theme (white background)
- Minimal legal links
- Role-based navigation (seeker, employer, admin)

**Example Usage:**
```tsx
<Footer variant="dashboard" userRole="seeker" />
```

## Implementation Details

### Footer Props Interface
```typescript
interface FooterProps {
  variant?: 'public' | 'auth' | 'dashboard'
  userRole?: 'seeker' | 'employer' | 'admin'
}
```

### Layout Integration

The footer variants are automatically applied in the respective layouts:

1. **Public Layout** (`app/(public)/layout.tsx`):
   ```tsx
   <Footer variant="public" />
   ```

2. **Auth Layout** (`app/auth/layout.tsx`):
   ```tsx
   <Footer variant="auth" />
   ```

3. **Dashboard Layout** (`app/dashboard/layout.tsx`):
   ```tsx
   <Footer variant="dashboard" userRole={userRole} />
   ```

4. **Legal Layout** (`app/(legal)/layout.tsx`):
   ```tsx
   <Footer variant="public" />
   ```

### Dashboard Quick Links

The dashboard footer includes role-specific quick links:

**For Seekers:**
- Dashboard
- Applications
- Saved Jobs
- Profile
- Notifications
- Settings

**For Employers:**
- Dashboard
- My Jobs
- Applicants
- Profile
- Notifications
- Settings

**For Admins:**
- Dashboard
- Users
- Jobs
- Analytics
- Settings

## Styling Consistency

All footer variants maintain the SkillConnect brand colors:
- Primary: Orange (`#ea580c`)
- Secondary: Green accent
- Consistent typography and spacing
- Responsive design for all screen sizes

## Benefits

1. **Contextual Design:** Each footer is tailored to its specific use case
2. **Better UX:** Auth pages have minimal distractions, dashboards have quick navigation
3. **Consistency:** All footers maintain brand identity while serving different purposes
4. **Maintainability:** Easy to update specific footer types without affecting others
5. **Performance:** Each footer variant only loads the necessary components

## Future Enhancements

- Add analytics tracking for footer link clicks
- Implement dynamic content based on user preferences
- Add language support for internationalization
- Include more role-specific quick links as the platform grows 