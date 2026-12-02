# Project memory

## Product intent & audience

- Small, focused web utility tools/calculators (first: loan EMI calculator)
- Single-purpose ephemeral tools — no data persistence needed
- Production-quality deliverables, not demos

## Brand personality & voice

- Practical and transparent: show formula/assumptions alongside results
- Clear, direct explanations for input requirements

## Visual design & UX direction

- Non-cookie-cutter, polished production aesthetics (global instruction in `.bolt/prompt` referenced)
- Live input validation with messages under each field
- Instant results update as inputs change
- Visual breakdowns (e.g., bar showing principal vs interest split)
- Reset button and explanatory notes included
- Results surfaced: monthly EMI, total interest, total payment

## Decisions, constraints & rationale

- Plain in-memory React state for ephemeral tools — no database/persistence wired unless required
- Build verification run before marking work complete
- Stack: Vite + React, Tailwind CSS, lucide-react icons, `@/` path alias to `src/` (per `.bolt/prompt`)
- Custom CSS-based visualizations used over charting libraries to avoid extra packages

## Open questions & assumptions

- Future tools may need persistence — not yet specified
- Responsive breakpoints and accessibility conformance level not yet defined
- Whether richer charts will eventually warrant a library remains open