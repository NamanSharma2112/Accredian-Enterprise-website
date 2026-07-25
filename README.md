# Accredian Enterprise Landing Page

A responsive enterprise corporate landing page built with **Next.js (App Router)**, **Tailwind CSS v4**, **TypeScript**, and **Lucide Icons**. Designed to showcase enterprise upskilling programs, competency assessment frameworks, client testimonials, and interactive lead capture.

---

## 🚀 Setup & Installation Instructions

Follow these steps to run the project locally:

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** (or yarn / pnpm)

### 1. Clone the repository
```bash
git clone https://github.com/your-username/my-app.git
cd my-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the local development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for Production
To verify TypeScript types and generate production static assets:
```bash
npm run build
npm start
```

---

## 🎯 Approach Taken

1. **Architecture & Component Structure**:
   - Organized into modular, reusable components inside `components/`:
     - `Navbar.tsx`: Sticky navigation header with responsive mobile drawer and smooth scrolling anchor links (`#home`, `#stats`, `#edge`, `#cat`, `#how-it-works`, `#faqs`, `#testimonials`).
     - `Hero.tsx`: High-converting header with call-to-action buttons and interactive progress card.
     - `StatsSection.tsx`: Dark-themed key metric performance counters.
     - `ClientsSection.tsx`: Enterprise client network showcase.
     - `AccredianEdge.tsx`: Value proposition grid highlighting customized curriculums and labs.
     - `CatSection.tsx`: Dedicated section for the Competency Assessment & Career Advancement Track.
     - `HowItWorks.tsx`: Step-by-step 4-stage corporate training process.
     - `FaqSection.tsx`: Interactive FAQ accordion.
     - `TestimonialsSection.tsx`: Executive client success stories.
     - `LeadForm.tsx`: Modal dialog for capturing corporate training requests.
     - `Footer.tsx`: Pre-footer CTA banner, contact information, and company links.

2. **Lead Capture & API Integration (Bonus Feature)**:
   - Built a functional lead capture form modal with input validation (required fields and email format check).
   - Integrated with Next.js App Router API route (`app/api/leads/route.ts`) handling `POST` requests, server-side payload logging, error handling, and structured JSON responses.

3. **Styling & User Experience**:
   - Styled with Tailwind CSS v4 for clean, responsive viewports across mobile, tablet, and desktop.
   - Incorporated glassmorphism header effects, smooth scrolling, clean section whitespace, and interactive hover states.

4. **SEO Optimization**:
   - Configured title, meta description, and keywords in `app/layout.tsx`.
   - Used semantic HTML5 section containers and headings (`h1` through `h4`).

---

## 🤖 AI Usage Explanation

### Where AI Helped
- **Boilerplate & Layouts**: Generated initial TypeScript component templates and grid structures for feature cards and statistics counters.
- **Form State Patterns**: Assisted in setting up state handler logic for input changes and API fetch requests in `LeadForm.tsx`.
- **Copy Alignment**: Helped draft enterprise-focused copy for headlines, program tracks, and FAQ items.

### What Was Modified & Improved Manually
- **Icon Import Resolution**: Fixed build failures caused by non-existent brand icon exports from `lucide-react` by replacing them with valid Lucide icons.
- **Navbar Streamlining**: Re-structured and filtered the navigation links to eliminate UI crowding on tablet and desktop screens while keeping exact anchor scroll targets working.
- **Section ID Alignment**: Ensured every nav item (`#home`, `#stats`, `#edge`, `#cat`, `#how-it-works`, `#faqs`, `#testimonials`) maps to a real section ID on the page.
- **Spacing & Visual Hierarchy**: Manually adjusted padding (`py-20`, `py-24`), font sizes, border colors, and mobile drawer transitions.
- **API Route Validation**: Added email format regex checking and specific HTTP status code responses (`400 Bad Request`, `500 Internal Error`) in `app/api/leads/route.ts`.

---

## 🛠️ Improvements to Make with More Time

1. **Database Integration**: Connect `app/api/leads/route.ts` to a database (e.g. PostgreSQL via Prisma ORM) or integrate directly with a CRM service like HubSpot or Salesforce.
2. **Scroll Animations**: Implement `framer-motion` for entrance animations as sections scroll into view.
3. **Automated Testing**: Add unit tests using Jest/React Testing Library and End-to-End tests using Playwright.

---

## 📦 Vercel Deployment

This project is built using standard Next.js App Router conventions and can be deployed directly to **Vercel**:
1. Push the code to GitHub.
2. Connect the GitHub repository in the Vercel Dashboard.
3. Vercel will automatically detect Next.js and deploy the site.
