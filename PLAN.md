# One Desk — Theme Showcase

## 1. Requirements gap analysis

The owner is the reviewer. The presentation is needed now, all three businesses must be represented, screen examples should be detailed, selections should last only for the current browser session, and the primary demo environment is laptop Chrome or Brave. There is no existing business name, logo, or brand system. The implementation uses fictional workspace names and replaceable color accents; these are prototype content, not recommendations for the final brand.

Open inputs to confirm before production implementation:

1. What are the legal and customer-facing names of the three businesses?
2. Are there existing operational terms, product catalogs, sample records, or workflow rules that should replace the fictional mock data?
3. Should access roles or sensitive fields differ between the owner, staff, trainers, clinicians, or cashiers?
4. Which browser/device versions and any accessibility needs beyond WCAG AA should be supported in production?
5. Who is the final approver, and should approval be a signed client artifact or only a design decision?
6. Should approved theme choices eventually persist per user, business, or organization? This prototype does not persist them.

These are non-blocking for the presentation. Placeholder names are Northstar Fitness, Field & Foundry, and Clearview Optics; sample accents are violet, warm red-brown, and deep teal.

## 2. Screen inventory

### Shared/core
- Central workspace shell: business switcher, shared sidebar, profile, notifications, preview state.
- Overview dashboard: business-specific KPIs, recent activity, schedule, and activity chart.
- Shared settings entry, owner profile affordance, mock quick actions, and review/approval flow.
- Theme Showcase: live theme controls, current-selection summary, alternate-direction comparison, and JSON export.

### Gym — Northstar Fitness
- Overview
- Members and membership renewals
- Check-ins and access activity
- Trainers and specialties
- Classes and schedule
- Payments

### Meat shop — Field & Foundry
- Overview
- Inventory and weight-on-hand
- Products / cuts and price per pound
- Orders and pickup queue
- Suppliers / deliveries
- Payments

### Optics — Clearview Optics
- Overview
- Appointments
- Eye exams
- Prescriptions
- Frames and lenses
- Orders and pickup

Navigation changes the selected workspace view; all values and actions are mock-only.

## 3. Design-token architecture

- **React + Vite + Tailwind CSS v4** are the prototype foundation. Tailwind is wired through the Vite plugin.
- **CSS custom properties** are the runtime source of truth. React changes `data`-style classes and sets accent tokens on the app shell; components do not contain theme-specific markup.
- Token families: semantic surfaces (`--canvas`, `--panel`, `--panel-muted`), text (`--text`, `--muted`), borders/shadows, accent/foreground, radius, density, and typography.
- `@theme inline` maps the semantic CSS variables to Tailwind color/radius names. This is compatible with a later **shadcn/ui** layer: its components can consume the same semantic tokens without changing business screens.
- This presentation prototype uses native accessible controls and custom CSS for the bespoke live-switching design studio. shadcn/ui components can be introduced for production forms, dialogs, selects, and menus; adding a library is not needed to demonstrate the token system.
- Accent strategy: per-business placeholder colors or one unified palette accent; a custom color picker is also available.
- State stays in React memory only. There is no localStorage, backend, or automatic save. Export downloads the current token selection as JSON; the approval form captures a session-only confirmation.

## 4. Theme presets

Seven visual systems are available; each can be combined with all four color palettes (28 style/palette combinations), light/dark mode, typography, radius, density, and sidebar options.

| Style | Visual direction |
|---|---|
| Modern SaaS | Balanced surfaces and familiar admin patterns |
| Glass | Frosted surfaces, translucent layers, soft blur |
| Minimal | Quiet borders, less elevation, restrained chrome |
| Material | Clear elevation and dimensional surfaces |
| Neumorphic | Soft embossed/debossed surfaces |
| Dark / Neon | Dark canvas with vivid accents and glow |
| Brutalist | Hard edges, strong outlines, graphic hierarchy |

| Color preset | Accent | Intended character |
|---|---:|---|
| Ocean | `#315FBD` | Confident, dependable |
| Ember | `#BD5138` | Warm, energetic |
| Sage | `#34765E` | Natural, calm |
| Violet | `#5742C4` | Expressive, contemporary |
| Custom | Client-selected | Browser color picker + editable hex |

Per-business placeholders: Gym `#6D5CE8`, Meat shop `#A64224`, Optics `#08766F`. These remain illustrative until the owner selects a brand direction. Solid accent controls choose a contrasting foreground; custom colors are checked against the selected surface for readable text. Final production palettes still need a full WCAG AA audit across every state.

Typography options: modern sans, editorial serif, technical monospace. Radius: soft, rounded, square. Density: comfortable, compact. Sidebar: expanded, compact.

## 5. Client-facing theme switcher UX

1. Choose one of three business workspaces to preview realistic contextual mock data.
2. Select a visual style; the same screen structure stays in place while the surface treatment changes.
3. Choose Ocean, Ember, Sage, Violet, or a custom color; choose per-business accents or one unified brand.
4. Toggle light/dark and adjust typography, radius, density, and sidebar layout.
5. Optionally compare a calmer alternative direction alongside the current selection.
6. Export a JSON token summary or open Review & approve. Approval is session-only; export is an explicit user download.

Controls are keyboard-operable, labeled, and include visible focus states. Layouts reflow for tablet and mobile; laptop is the primary presentation size.

## 6. Phased build plan and effort estimate

Estimate assumes one frontend developer, an existing React/Vite repo, no backend, and client feedback available within one business day.

| Phase | Scope | Estimate |
|---|---|---:|
| A. Presentation prototype | Theme showcase, dashboard shell, mock data, responsive theme controls, export/approval | 1–2 days |
| B. Client review | Live demo, record preferred direction and revisions | 0.5 day |
| C. UX refinement | Apply approved direction, validate key screens and responsive behavior | 2–3 days |
| D. Accessibility and QA | Contrast/state audit, keyboard checks, browser QA, polish | 1–2 days |
| E. Production front-end foundation | Reusable business modules, real workflows, API integration seams | 5–8 days, excluding backend/integration uncertainty |

The current scope implements Phase A. Phases C–E depend on approved branding, actual workflow rules, and production data/API contracts.

## 7. Client presentation flow and sign-off

**Demo script (about 8–10 minutes)**
1. Explain the goal: pick a visual direction, not approve a finished product or workflow.
2. Start on the gym overview; point out that business switching changes contextual data while the shared shell stays consistent.
3. Visit the meat-shop inventory/orders and optics appointments/prescriptions to validate each business has a recognizable workspace.
4. Compare Modern SaaS, Glass, Minimal, Material, Neumorphic, Dark/Neon, and Brutalist on the same dashboard.
5. Demonstrate palette variants, per-business vs unified accents, custom color, light/dark, typography, density, radius, and sidebar.
6. Enable the alternative preview and ask which direction feels most appropriate.
7. Review the token summary, export JSON if desired, and complete the approval form.
8. State what is excluded: authentication, backend, real workflows, real customer/patient data, and final brand assets.

**Approval form captured by the prototype**
- Approver name
- Selected business preview
- Style, palette/accent strategy, color mode, typography, radius, density, sidebar
- Optional notes
- Date/time of approval

Approval is a prototype-session record only. Download the JSON before closing the page if a durable copy is required.
