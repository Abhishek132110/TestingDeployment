# PromptBoost AI - Design Philosophy

## Chosen Design Approach: **Premium Dark SaaS**

### Design Movement
Modern minimalist SaaS with glassmorphism accents, inspired by Linear, Raycast, and Perplexity. The aesthetic balances technical sophistication with approachable elegance.

### Core Principles
1. **Clarity through Minimalism**: Remove visual noise; every element serves a purpose
2. **Premium Dark Mode**: Deep, rich backgrounds with carefully calibrated contrast
3. **Smooth, Purposeful Motion**: Animations enhance usability, never distract
4. **Glassmorphic Depth**: Frosted glass effects create visual hierarchy without clutter

### Color Philosophy
- **Primary**: Deep indigo-to-purple gradient (primary action, accent highlights)
- **Background**: Near-black with subtle blue undertone (`oklch(0.10 0.008 260)`)
- **Card/Surface**: Slightly elevated gray (`oklch(0.15 0.008 260)`)
- **Accent**: Vibrant purple (`oklch(0.65 0.25 280)`)
- **Text**: Soft white for primary, muted gray for secondary
- **Intent**: Creates a premium, focused environment that reduces cognitive load

### Layout Paradigm
- **Hero Section**: Asymmetric layout with gradient accent on left, text on right
- **Feature Cards**: 3-column grid that collapses to 1 on mobile, with staggered entrance
- **Prompt Enhancer**: Split layout—input on left, output on right (desktop); stacked (mobile)
- **Whitespace**: Generous padding (2-4rem) between sections

### Signature Elements
1. **Gradient Accents**: Purple-to-blue gradients on CTAs and highlights
2. **Frosted Glass Cards**: Semi-transparent backgrounds with backdrop blur
3. **Animated Icons**: Subtle scale/fade animations on hover
4. **Smooth Dividers**: Organic wave or diagonal transitions between sections

### Interaction Philosophy
- **Hover Lift**: Cards and buttons scale slightly (1.02x) with soft shadow on hover
- **Button Press**: Scale down (0.97x) on active state for tactile feedback
- **Fade Transitions**: 200-300ms ease-out for all state changes
- **Loading States**: Animated skeleton screens, not spinners
- **Copy Feedback**: Toast notification with checkmark icon

### Animation Guidelines
- **Entrance**: Fade + scale-up (0.95 → 1) over 300ms
- **Hover**: Scale 1 → 1.02 over 150ms
- **Button Press**: Scale 1 → 0.97 over 100ms
- **Transitions**: Use `cubic-bezier(0.23, 1, 0.32, 1)` for snappy feel
- **Stagger**: 50-80ms between grouped items
- **Respect Motion**: Gate animations behind `prefers-reduced-motion`

### Typography System
- **Display Font**: Poppins Bold (700) for headlines—modern, geometric, premium
- **Body Font**: Inter (400, 500, 600) for body text—clean, readable, technical
- **Hierarchy**:
  - H1: Poppins 700, 48px (desktop), 32px (mobile)
  - H2: Poppins 700, 32px (desktop), 24px (mobile)
  - H3: Poppins 600, 24px
  - Body: Inter 400, 16px
  - Small: Inter 400, 14px
  - Label: Inter 500, 12px

### Brand Essence
**One-liner**: "Transform raw ideas into AI-ready instructions—instantly."
**Personality**: Intelligent, Efficient, Elegant

### Brand Voice
- **Headlines**: Direct, action-oriented, no filler
  - ✅ "Turn Basic Prompts into Expert-Level AI Instructions"
  - ❌ "Welcome to our website"
- **CTAs**: Clear, benefit-driven
  - ✅ "Enhance Prompt"
  - ❌ "Get started today"
- **Microcopy**: Conversational but professional
  - ✅ "What would you like AI to help you with?"
  - ❌ "Enter your prompt here"

### Logo & Branding
- **Wordmark**: "PromptBoost" in Poppins Bold with a subtle purple gradient
- **Icon**: Stylized upward arrow or lightning bolt in purple, representing enhancement
- **Favicon**: Small icon version, 32x32px

### Signature Brand Color
**Vibrant Purple**: `oklch(0.65 0.25 280)` — unmistakably PromptBoost, used for CTAs, accents, and highlights

---

## Style Decisions
- Dark mode is the default and only theme
- Rounded corners: 12px for cards, 8px for buttons
- Shadows: Soft, elevated (0 4px 12px rgba(0,0,0,0.3))
- Glassmorphism: 10-20% opacity with backdrop blur for card overlays
- Mobile-first responsive design with breakpoints at 640px, 1024px
