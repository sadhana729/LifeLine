# Lifeline — Small Actions. Saved Lives.

> **Digital Humanitarian & Health Awareness Platform**  
> Developed for the **SSN YRC Mega Online Activity Event 2026**  
> *"You don't need to be a hero to save a life. You just need to know what to do."*

---

## 🌟 Overview

**Lifeline** is a modern, responsive, and interactive frontend educational platform inspired by the Youth Red Cross (YRC) and humanitarian service themes. Developed for the SSN YRC Mega Online Activity Event 2026, Lifeline makes essential life-saving, health awareness, mental well-being, and disaster preparedness knowledge practical, engaging, and accessible to college students, volunteers, and the community.

---

## ✨ Features & Modules

### 1. 🏠 Immersive Landing Experience (`/`)
- **Split Hero Layout**: Editorial presentation with dynamic organic badges and core humanitarian quote.
- **Purpose Framework**: Interactive *KNOW*, *ACT*, and *HELP* pillars.
- **Core Topics Grid**: 4 prominent module preview cards with subtle micro-interactions.
- **Interactive Previews**: Direct entry points to scenarios, knowledge quizzes, and the 7-Day challenge.
- **Impact Statement**: Inspiring call to community action.

### 2. 📚 Awareness Hub (`/learn`)
- Comprehensive overview with estimated reading times, badges, and learning journey milestones (*Discover*, *Learn*, *Practice*, *Share*).
- **Extended Curriculum**: Interactive expandable drawers for *Hygiene & Infection Prevention*, *Environmental Health*, *Food Safety*, and *Humanitarian Volunteerism*.

### 3. 🩹 First Aid Essentials (`/learn/first-aid`)
- Evidence-based guidance based on WHO and IFRC protocols.
- Protocols for:
  - Fainting / Syncope (recovery position, why oral fluids must never be given, CPR triggers).
  - Thermal Burns (10–20 min cool running water, debunking ice and butter).
  - Nosebleeds (sitting upright, leaning forward, pinching Kiesselbach plexus).
  - Cuts & Severe Bleeding (direct pressure, not removing embedded objects).
  - Choking in conscious adults (back blows, abdominal thrusts, avoiding blind sweeps).
- **Emergency Action Checklist**: Interactive drill with local progress tracking and reset capability.
- **Knowledge Check**: 3 sample questions with immediate feedback.
- **Pan-India Emergency Notice**: Dial **112** (ERSS) prominent advisory.

### 4. 🩸 Voluntary Blood Donation (`/learn/blood-donation`)
- Explains whole blood and component separation (red cells, platelets, fresh frozen plasma).
- **4-Step Donation Journey**: Registration, health screening (haemoglobin ≥ 12.5 g/dL), donation, recovery.
- **Interactive Myth vs Fact**: 8 interactive statements debunking fears with scientific citations.
- **Eligibility Guidelines (India)**: Criteria from the National Blood Transfusion Council (NBTC) and e-RaktKosh.
- **Pre- and Post-Donation Care**: Nutrition, hydration, and recovery guidelines.

### 5. 🧠 Mental Well-being (`/learn/mental-health`)
- Non-judgmental, compassionate exploration of emotional health.
- **Everyday Self-Care**: 6 pillars (Pause, Connect, Move, Rest, Boundaries, Support).
- **5-4-3-2-1 Sensory Grounding Tool**: Step-by-step interactive breathing and grounding exercise.
- **Supporting a Friend**: 4 core principles and empathetic conversation starters.
- **Urgent Safety & Helplines**: Immediate guidance and verified **Tele-MANAS** helpline (**14416** / 1800-891-4416).
- **Private Mood Reflection**: Local browser reflection check-in without external tracking.

### 6. 🛡️ Disaster Preparedness (`/learn/disaster-preparedness`)
- **Interactive 72-Hour Go-Bag Builder**: Category filters, real-time checklist percentage, local persistence, and printable format.
- **Household Emergency Communication Plan**: Form to save local meeting points and emergency contacts (stored strictly in browser `localStorage`).
- **Hazard Awareness Matrix**: Action protocols for Floods, Earthquakes (Drop, Cover, Hold On), Fires, and Cyclones based on NDMA India guidelines.
- **Preparedness Mini-Quiz**: Immediate feedback questions.

### 7. 🎯 Interactive Missions: You Decide (`/missions`)
- 5 multi-step, real-world educational scenarios:
  1. *Auditorium Collapse (First Aid & CPR triage)*
  2. *Struggling Friend (Active listening & empathy)*
  3. *Blood Donation Misinformation (Debunking myths)*
  4. *Monsoon Inundation (Flood safety & avoiding fast currents)*
  5. *Community Clean-up (Infection prevention & hand hygiene)*
- Real-time choice evaluation, constructive feedback without shaming, and completion badges.

### 8. ❓ Humanitarian Awareness Quiz (`/quiz`)
- 10 randomized questions drawn from a curated pool of **25+ questions**.
- Covers First Aid, Blood Donation, Mental Well-being, Disasters, Hygiene, and Youth Red Cross history.
- Immediate explanation after each response.
- Scoring levels (*Lifeline Champion*, *Community Learner*, *Awareness Explorer*).
- Persistent stats: Best score, last score, and attempt counter stored locally.

### 9. 🗓️ 7-Day Good Deeds Challenge (`/challenge`)
- Self-paced community service challenge with 7 action-oriented days.
- Tasks: *Helping Hand*, *Listening Ear*, *Knowledge Step*, *Clean Environment*, *Gratitude Act*, *Awareness Share*, and *Lifelong Commitment*.
- Persistent checkbox states with progress bar and completion celebration.

### 10. ℹ️ About Lifeline & YRC (`/about`)
- Philosophy and project background for SSN YRC 2026.
- The 4 Lifeline Principles: *Humanity*, *Knowledge*, *Responsibility*, and *Community*.
- Educational history and objectives of the Youth Red Cross (YRC) and Indian Red Cross Society (IRCS).
- Comprehensive statutory disclaimer and central source bibliography.

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS with custom editorial humanitarian color palette
- **Routing**: React Router DOM 7
- **Animations**: Framer Motion (with `prefers-reduced-motion` compliance)
- **Icons**: Lucide React
- **Persistence**: Pure Frontend `localStorage` (No server, database, or external cookies required)

---

## 🎨 Design System & Accessibility

- **Palette**: Deep Forest (`#164E45`), Primary Teal (`#0F766E`), Bright Teal (`#14B8A6`), Warm Cream (`#FAF8F2`), Ink (`#202A29`), and subtle topic accents (Coral, Rose, Indigo, Amber).
- **Typography**: Manrope for editorial headings; Inter for body copy.
- **Accessibility (WCAG 2.2 AA)**: Semantic HTML5 landmarks, visible focus rings, high contrast ratios, screen-reader labels, and reduced-motion fallbacks.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher)

### Installation
Clone or navigate to the repository directory:
```bash
npm install
```

### Development Server
Run the local Vite development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### Production Build
Compile and bundle the production-ready application:
```bash
npm run build
```
Preview the built distribution locally:
```bash
npm run preview
```

### Automated Testing
Run the Vitest unit, component, and routing test suite:
```bash
npm test
```

---

## 🌐 GitHub Pages Hosting & Deployment

Lifeline is configured for automated deployment to **GitHub Pages** using GitHub Actions.

- **Hosting Platform**: GitHub Pages (Static Hosting)
- **Deployment URL**: [https://sadhana729.github.io/LifeLine/](https://sadhana729.github.io/LifeLine/)
- **Repository Base Path**: `/LifeLine/`
- **Routing Strategy**: `HashRouter` (`/#/learn`, `/#/quiz`, etc.) ensures reliable static routing and prevents 404 errors on page refresh or direct navigation on GitHub Pages. An additional `404.html` SPA fallback is automatically generated during `npm run build`.

### How Automatic Deployments Work
1. Pushing commits to the `main` branch triggers the GitHub Actions workflow defined in `.github/workflows/deploy.yml`.
2. The workflow performs a clean dependency installation (`npm ci`), runs the test suite (`npm test`), compiles the production bundle (`npm run build`), packages the `/dist` directory, and deploys it to the official `github-pages` environment.

### How to Manually Trigger a Deployment
1. Go to your GitHub repository: `https://github.com/sadhana729/LifeLine`.
2. Click on the **Actions** tab.
3. Select **Deploy Lifeline to GitHub Pages** in the left sidebar.
4. Click **Run workflow**, choose the `main` branch, and click **Run workflow**.

### GitHub Repository Settings Setup
To enable deployment from GitHub Actions:
1. Open **Settings** in the GitHub repository.
2. Select **Pages** under the "Code and automation" section.
3. Under **Build and deployment** → **Source**, select **GitHub Actions**.

### Troubleshooting GitHub Actions Deployments
- **404 on Direct Page Refresh**: The project uses `HashRouter` combined with a built `404.html` copy, ensuring all direct URLs like `https://sadhana729.github.io/LifeLine/#/missions` resolve correctly without requiring server-side URL rewrites.
- **Workflow Permissions**: Ensure GitHub Pages has write permissions by verifying that workflow permissions in repository settings allow GitHub Actions to read repository contents and publish Pages.
- **Node.js Compatibility**: The workflow runs on Node.js 20 LTS for reproducible, stable builds.

---

## 📚 Verified Sources & Statutory References

All medical and emergency guidelines in Lifeline are verified against authoritative statutory guidelines:
- **First Aid**: World Health Organization (WHO), International Federation of Red Cross and Red Crescent Societies (IFRC), National Emergency Response System (112.gov.in).
- **Blood Donation**: National Blood Transfusion Council (NBTC), e-RaktKosh (Ministry of Health & Family Welfare, Govt. of India).
- **Mental Health**: Tele-MANAS National Helpline (14416 / 1800-891-4416), WHO Mental Health Division.
- **Disaster Preparedness**: National Disaster Management Authority (NDMA, India).
- **Youth Red Cross**: Indian Red Cross Society (IRCS).

---

## ⚖️ Disclaimer

*Lifeline is an independent educational awareness initiative developed for the SSN YRC Mega Online Activity Event 2026. It is not an official branch of the International Federation of Red Cross or Indian Red Cross Society. It does not provide clinical diagnoses or professional medical advice. In any acute medical emergency in India, dial **112** immediately.*

---

**Lifeline | SSN YRC Mega Online Activity Event 2026 | Small Actions. Saved Lives.**
