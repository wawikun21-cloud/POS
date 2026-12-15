# One Desk — Client Theme Showcase

## 1. Requirements gap analysis

### Confirmed
- The owner is the reviewer; the prototype is for a presentation now.
- It must represent all three businesses with detailed, realistic mock data.
- The client has no existing name, logo, colors, or visual identity.
- Theme choices should last only for the current session; the prototype must also offer an explicit export.
- Primary demo device: laptop using Chrome or Brave.
- Stack recommendation: React + Vite + Tailwind CSS v4 with semantic CSS tokens. Keep the token contract compatible with shadcn/ui components as the product grows.

### Questions to confirm before production
1. What are the legal and customer-facing names of the gym, meat shop, and optics business?
2. Are there real brand assets or color directions to apply after this visual exploration?
3. What business-specific terms, product catalogs, sample records, or workflow rules must replace the illustrative mock data?
4. Do staff roles need different access or screen visibility (for example trainers, clinicians, cashiers)?
5. Are there required browser/device versions or accessibility needs beyond WCAG AA?
6. Who is the final approver, and should approval become a durable signed artifact?
7. Once implemented for real, should theme preferences persist per user, business, or organization?

These are not blockers for the visual review. The names Northstar Fitness, Field & Foundry, and Clearview Optics are fictional placeholders; their accents are examples only.

## 2. Screen inventory

| Shared workspace | Gym | Meat shop | Optics |
|---|---|---|---|
| Business switcher and shared navigation | Overview | Overview | Overview |
| Dashboard, profile, notifications | Members / memberships | Inventory / weight on hand | Appointments |
| Settings and theme showcase | Check-ins | Products / cuts / price per weight | Eye exams |
| Session-only approval and JSON export | Trainers | Orders / pickup | Prescriptions |
|  | Classes | Suppliers | Frames and lenses |
|  | Payments | Payments | Orders / pickup |

The prototype has an interactive overview and domain-specific mock list states reachable from the sidebar. Actions are illustrative; no real records are created or changed.

## 3. Design-token architecture

- **React + Vite + Tailwind CSS v4**; Tailwind is enabled with its Vite plugin.
- **CSS variables are the theme contract.** Business screens remain shared; CSS tokens and style classes change the look without rewriting components.
- Semantic token families cover canvas/surfaces, text, border, shadow, accent, typography, radius, density, and layout.
- Tailwind `@theme inline` maps those tokens to semantic utilities. The same contract can feed **shadcn/ui** components later. The prototype uses native controls and custom CSS to keep the theme changes immediate and visible.
- Accent options: independent business accents, one unified palette accent, and a custom color.
- State lives in React memory only. There is no backend, local storage, or automatic persistence. JSON export is an explicit download.

## 4. Theme presets

Each visual style works with all four color presets (28 design/palette combinations), light/dark mode, and layout/typography settings.

| Style | Description |
|---|---|
| Modern SaaS | Familiar, balanced workspace UI |
| Glass | Frosted, translucent layers |
| Minimal | Spacious, quiet surfaces |
| Material | Elevated cards and depth |
| Neumorphic | Soft, sculpted surfaces |
| Dark / Neon | Dark canvas, vivid accent |
| Brutalist | Hard edges, strong outlines |

| Color preset | Accent | Direction |
|---|---:|---|
| Ocean | `#315FBD` | Confident, dependable |
| Ember | `#BD5138` | Warm, energetic |
| Sage | `#34765E` | Natural, calm |
| Violet | `#5742C4` | Expressive, contemporary |
| Custom | Chosen live | Client-defined accent |

**Per-business preview accents:** Gym `#6D5CE8`, Meat shop `#A64224`, Optics `#08766F`. These placeholders can be replaced when a brand direction is approved.

Additional live controls: modern/editorial/technical typography; soft/rounded/square corners; comfortable/compact density; expanded/compact sidebar; light/dark mode.

## 5. Client-facing theme switcher UX

1. Pick a business from the workspace selector.
2. Pick a visual style; the mock screen structure remains stable for a fair comparison.
3. Pick a color preset or custom color; compare per-business accents with a single unified accent.
4. Change mode, typography, radius, density, and sidebar.
5. Optionally compare an alternate direction side-by-side.
6. Review the current selection, export JSON, or complete the session-only approval form.

The showcase has keyboard-operable controls, visible focus states, responsive layouts, and contrast-aware foregrounds for accent actions. Final client colors still require contrast validation across all real UI states.

## 6. Phased build plan and effort estimate

Assumption: one frontend developer, existing repo, one feedback round per day, excluding backend work.

| Phase | Deliverable | Effort |
|---|---|---:|
| A. Presentation prototype | Theme showcase, three workspaces, interactive mock screens, export and approval | 1–2 days |
| B. Client review | Live demo and recorded direction | 0.5 day |
| C. UX refinement | Apply selected direction and real brand inputs | 2–3 days |
| D. Accessibility / QA | Contrast, keyboard, responsive, Chrome/Brave checks | 1–2 days |
| E. Production front-end foundation | Reusable modules and integration seams for real workflows | 5–8 days, excluding backend |

Phases C–E depend on approved branding, actual business rules, and API/data contracts. The current build covers Phase A.

## 7. Presentation flow and approval

### Demo script (8–10 minutes)
1. Set context: this is a look-and-feel decision, not a production workflow approval.
2. Show Gym Overview and explain the shared shell/business switcher.
3. Visit meat inventory/orders and optics appointments/prescriptions to validate distinct business needs.
4. Compare the seven design styles on the same workspace.
5. Explore palette choices, unified vs per-business accents, custom color, light/dark, type, density, radius, and sidebar.
6. Toggle the alternate direction and ask which feels most suitable.
7. Review the token summary, export JSON, and record a preferred direction.
8. Reconfirm exclusions: no authentication, backend, real patient/customer data, or connected business workflows.

### Approval/sign-off fields
- Approver name
- Business context viewed
- Selected design style and color/accent strategy
- Light/dark, typography, radius, density, sidebar
- Optional notes and requested follow-ups
- Approval date/time

This confirmation exists only in the open session. Export the JSON before closing the page if a copy is needed.
