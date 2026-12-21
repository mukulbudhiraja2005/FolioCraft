# FolioCraft — SaaS Portfolio Builder

A full-stack, no-code Portfolio Builder web application built with **Next.js (App Router + TypeScript + Tailwind CSS + Framer Motion)** on the frontend and **Node.js + Express.js + MongoDB (Mongoose)** on the backend.

## Project Structure

```
AI-portfolio/
├── frontend/
│   ├── app/
│   │   ├── page.tsx                  # SaaS Landing Page with live preview
│   │   ├── login/page.tsx            # User Login
│   │   ├── signup/page.tsx           # User Registration
│   │   ├── forgot-password/page.tsx  # Password Reset Request
│   │   ├── reset-password/page.tsx   # Password Reset Confirmation
│   │   ├── dashboard/page.tsx        # Protected Portfolio Builder Workspace
│   │   └── portfolio/[slug]/page.tsx # Public Published Portfolio Route
│   ├── components/
│   │   ├── landing/Navbar.tsx
│   │   ├── dashboard/
│   │   │   ├── PortfolioEditorForm.tsx
│   │   │   ├── CustomizePanel.tsx
│   │   │   └── AnalyticsPanel.tsx
│   │   └── templates/
│   │       ├── PortfolioRenderer.tsx # 5 distinct customizable templates
│   │       └── ContactFormWidget.tsx # Working visitor contact form
│   ├── hooks/
│   │   ├── useAuth.tsx
│   │   └── useToast.tsx
│   ├── services/
│   │   ├── api.ts
│   │   └── samplePortfolios.ts
│   └── types/portfolio.ts
│
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── portfolioController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Portfolio.js
│   │   └── ContactMessage.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── portfolioRoutes.js
│   ├── services/portfolioService.js
│   └── server.js
│
└── README.md
```

## Features

- **Landing Page**: Hero section, live template previewer, How It Works, 5 template previews, features grid, interactive example portfolios, FAQ accordion, and footer.
- **Authentication**: Sign Up, Login, Logout, Forgot Password & Reset Password with JWT + `bcryptjs`.
- **Portfolio Builder Dashboard**:
  - Personal Info (including Profile Photo & Resume upload)
  - Dynamic Skills with categories & proficiency levels
  - Work Experience, Unlimited Projects (with screenshot upload), Education, Certifications, and Contact details
  - 5 Switchable Templates: Modern Minimal, Dark Developer, Creative Animated, Professional Corporate, Premium 3D
  - Design Customization: Primary Color, Background Theme, Font Style, Layout Spacing, Section Reordering, Animation Style, Project Display Style
  - Instant Live Preview with Desktop & Mobile toggles
  - Unique Public Slug URL (`/portfolio/your-slug`) & One-Click Publish/Unpublish
  - Built-in Analytics (views, project clicks) and Visitor Contact Inbox

## Getting Started

### 1. Prerequisites
- Node.js 18+
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas URI)

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
The Express API runs on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
The Next.js app runs on `http://localhost:3000`.
