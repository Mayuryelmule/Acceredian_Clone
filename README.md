# Accredian Enterprise Clone

A pixel-precise clone of [enterprise.accredian.com](https://enterprise.accredian.com) built with **Next.js 14 App Router**, **Tailwind CSS**, and a mock **API route** for lead capture.

---

## 🚀 Quick Start (Windows CMD / PowerShell)

```bash
# Step 1: Install dependencies (like downloading ingredients before cooking)
npm install

# Step 2: Start development server (like turning on the oven)
npm run dev

# Step 3: Open browser at http://localhost:3000
```

---

## 📁 Project Structure

```
accredian-clone/
├── src/
│   └── app/
│       ├── layout.js              ← HTML shell (like a picture frame)
│       ├── page.js                ← Main page (director/stage manager)
│       ├── globals.css            ← Global styles + animations
│       ├── api/
│       │   └── leads/
│       │       └── route.js       ← API endpoint (like a receptionist)
│       └── components/
│           ├── Navbar.js          ← Top navigation bar
│           ├── Hero.js            ← First section with lead form
│           ├── Partners.js        ← Client logos section
│           ├── AccredianEdge.js   ← Why choose us (timeline)
│           ├── DomainExpertise.js ← Subject areas (card grid)
│           ├── CourseSegmentation.js ← Tab-based course filter
│           ├── CATFramework.js    ← Learning methodology
│           ├── HowWeDeliver.js    ← Process + metrics
│           ├── Testimonials.js    ← Client quotes
│           ├── FAQ.js             ← Accordion Q&A
│           ├── Contact.js         ← Lead capture form
│           └── Footer.js          ← Links + social
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

---

## 🛠️ Tech Stack

| Technology   | Purpose                     | Real-life Analogy              |
|--------------|-----------------------------|-------------------------------|
| Next.js 14   | React framework + routing   | The building's structure       |
| App Router   | Page/layout system          | Floor plan of each room        |
| Tailwind CSS | Utility-first styling       | Pre-made furniture sets        |
| React Hooks  | State management            | Light switches in each room    |
| API Routes   | Backend endpoint            | Receptionist at the front desk |

---

## 🤖 AI Usage (Where Claude Helped)

1. **Component scaffolding** — Claude generated the initial structure of all 11 components
2. **Tailwind class combinations** — AI suggested responsive grid patterns and hover effects
3. **API route boilerplate** — The `route.js` file pattern was AI-generated
4. **Real-life analogies in comments** — Every comment explaining "why" came from AI assistance

### What I Modified/Improved Manually:
- Adjusted color palette to match Accredian's actual blue (#1A73E8)
- Refined the CAT Framework visual to use rotating rings
- Added the zigzag timeline layout in AccredianEdge
- Tuned mobile responsiveness breakpoints
- Added loading state and error handling in forms

---

## 🔌 API Endpoints

| Method | Endpoint    | Purpose                        |
|--------|-------------|-------------------------------|
| POST   | /api/leads  | Submit a lead (email + details)|
| GET    | /api/leads  | View all captured leads        |

**Test the API:**
```bash
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@company.com","company":"TechCorp"}'
```

---

## 📱 Responsive Design

- **Mobile first**: All components start at 1 column
- **Tablet (md: 768px)**: 2-column grids
- **Desktop (lg: 1024px)**: Full multi-column layouts
- **Navbar**: Hamburger menu on mobile, full links on desktop

---

## ⚡ Features

- ✅ Sticky responsive navigation with scroll shadow
- ✅ Animated hero with floating card illustration
- ✅ Lead capture form (Hero + Contact sections)
- ✅ Partner logo grid
- ✅ Zigzag timeline (Accredian Edge)
- ✅ Tab-filtered course segmentation
- ✅ CAT Framework with rotating ring animation
- ✅ 4-step delivery process with metrics
- ✅ Testimonial cards
- ✅ Accordion FAQ
- ✅ Full contact form with API integration
- ✅ Footer with social links

---

## 🚀 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts — your URL will be: https://accredian-clone-xxx.vercel.app
```

---

## 🔮 Improvements With More Time

1. **Database** — Replace in-memory leads array with MongoDB/Supabase
2. **Email notifications** — Send auto-response email when lead submits (Resend/SendGrid)
3. **Admin dashboard** — Password-protected `/admin` page showing all leads
4. **Animations** — Intersection Observer for scroll-triggered reveals
5. **SEO** — Dynamic metadata per section, Open Graph tags
6. **Testing** — Jest unit tests for components, Playwright E2E tests

