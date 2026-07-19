# DigiTel Unitel App Design Guidelines

## Design Approach
**Reference-Based**: Clone of DigiTel Unitel mobile app with exact visual fidelity to provided screenshots. Follow DigiTel's established design language, color scheme, and component patterns.

## Core Design Elements

### A. Color Palette

**Primary Colors (Light Mode - Default)**
- Brand Purple: 250 85% 95% (backgrounds, cards)
- DigiTel Red: 0 85% 55% (primary CTAs, accents)
- Deep Purple: 270 40% 25% (text, headers)
- Pure White: 0 0% 100% (card backgrounds)

**Accent & Functional**
- Success Green: 140 65% 45% (cashback, rewards)
- Warning Orange: 25 90% 55% (promotional badges)
- Soft Gray: 240 10% 96% (dividers, borders)
- Text Gray: 240 5% 35% (secondary text)

### B. Typography

**Font Stack**: System fonts (SF Pro Display for iOS feel, Roboto fallback)

**Hierarchy**:
- Hero Numbers: 32px/bold (₹1,068.07 balance displays)
- Section Headers: 18px/semibold (Payments Bank, Rewards 123)
- Card Titles: 16px/medium (Product names, service titles)
- Body Text: 14px/regular (Descriptions, account numbers)
- Small Labels: 12px/medium (Badges, tags, cashback amounts)
- Micro Text: 11px/regular (Terms, fine print)

### C. Layout System

**Spacing Units**: Tailwind 2, 3, 4, 6, 8 units
- Card padding: p-4 to p-6
- Section gaps: space-y-4 to space-y-6
- Button padding: px-6 py-3
- Icon spacing: gap-3 for icon-text pairs

**Container**: max-w-md mx-auto (mobile-first, 448px max)

### D. Component Library

**Cards**
- Elevated cards: rounded-2xl, shadow-sm, bg-white
- Info cards: rounded-xl, light purple background
- Promotional cards: rounded-xl with gradient overlays
- Service cards: grid layout, 2 columns, icon + text vertical stack

**Buttons**
- Primary (Red): Full width or auto, rounded-lg, semibold text, red background
- Secondary: Outlined with purple border, transparent background
- Text Links: Purple/red color, underlined on active

**Badges & Tags**
- Cashback badges: Small rounded pills, green/orange background, white text
- Promotional tags: Corner ribbons or floating badges on product cards
- Status indicators: Dot + text combination

**Navigation**
- Bottom Tab Bar: 4 items (Manage, Pay, Shop, Help), icons + labels, active state with red underline
- Top Header: White background, profile icon right, search icon, app logo/title left

**Input Fields**
- Search Bar: Rounded-full, light gray background, left icon, placeholder text
- Masked displays: Account numbers with dots (••••1234)

**Icons**: Use Heroicons (outline for inactive, solid for active states)

### E. Section Layouts

**Dashboard Hero**
- Payments Bank card at top: Balance prominently displayed, "Add Money" CTA
- Quick stats row beneath: Horizontal scroll if needed

**Service Grid**
- 2x2 or 4-column grid: Icons centered, labels below
- Equal height cards with subtle hover states

**Product Marketplace**
- Horizontal scroll cards: 280px width each, gap-4
- Product image top, title, price, CTA button below
- Promotional badges overlaid on top-right

**Promotional Banners**
- Full-width cards: Gradient backgrounds, contrasting text
- Left-aligned content with right-side graphic/illustration

**Account Section**
- Collapsed state: Account number masked, "View Details" link
- Status cards: Icon left, text center, arrow/action right

**Bottom Sheets/Modals**
- Rounded top corners (rounded-t-3xl)
- Handle bar at top for drag gesture indication
- White background, padding p-6

### F. Visual Patterns

**Gradients**: Subtle purple-to-pink gradients for promotional cards
**Shadows**: Minimal - use shadow-sm for cards, shadow-md for floating elements
**Borders**: 1px solid borders in light gray for separation
**Dividers**: 1px horizontal lines, 90% width, centered

### G. Animations

**Minimal Motion**:
- Button press: scale-95 on active
- Card tap: subtle shadow increase
- Tab switch: simple fade transition
- No elaborate scroll animations

### H. Mobile-Specific

**Touch Targets**: Minimum 44px height for all interactive elements
**Spacing**: Generous padding for thumb-friendly interaction
**Scroll**: Vertical primary scroll, horizontal for product carousels
**Safe Areas**: pb-20 for bottom nav clearance

### I. Data Display

**Financial Information**:
- Large, bold numbers for balances
- Currency symbol before amount
- Two decimal places for rupees
- Masked sensitive data with dots

**Product Cards**:
- Image/icon top (60-80px height)
- Title below, 2-line max
- Price/offer highlighted
- CTA button at bottom

**Status Indicators**:
- Active services: Green dot
- Pending actions: Orange dot
- Completed: Gray dot

### J. Critical Requirements

- **Mobile-first**: All layouts optimized for 375px-428px viewports
- **Card-based UI**: Everything in contained, elevated cards
- **Purple theme dominance**: Light purple backgrounds, white cards, red CTAs
- **Financial clarity**: Clear hierarchy for monetary values
- **Action-oriented**: Every card has clear next step (button/link)
- **Icon-driven**: Icons for all services/products for quick recognition
- **Promotional prominence**: Cashback offers and deals highly visible with badges