# Design system (`app/globals.css`; use via Tailwind e.g. `text-coral`, `bg-elevated`, or `var()`)
## Variants `lib/animations.ts`
staggerContainer: stagger 0.08s · staggerContainerFast: 0.06s · fadeUpItem: card/item opacity 0→1 y 20→0 0.4s · fadeUpHeader: page heading same, 0.5s
## Base colors (dark value)
var	value	meaning
--bg-deep	#0a0604	darkest bg (body)
--bg-surface	#120d0a	surfaces
--bg-elevated	#1a130f	elevated cards
--coral-bright	#ff7b3d	main coral (CTAs, accents)
--coral-mid	#e8641f	mid coral
--coral-dark	#a84510	dark coral
--gold-bright	#d4a574	gold/amber secondary accent
--gold-mid	#9d7045	dark gold
--text-primary	#fef7f0	main text
--text-secondary	#c9b5a0	secondary text
--text-muted	#8a7966	muted text
--border-subtle	rgba(201,181,160,0.14)	subtle border
--border-accent	rgba(255,123,61,0.32)	coral border
## Surfaces/shadows
--surface-coral-tint rgba(255,123,61,0.14) · --surface-gold-tint rgba(212,165,116,0.12) · --shadow-coral-soft/mid/strong coral at 0.18/0.28/0.4 · --shadow-gold-soft rgba(212,165,116,0.16)
## Tailwind tokens (@theme) → classes
--color-coral: text/bg/border-coral · --color-gold: text/bg/border-gold · --color-gold-mid: text-gold-mid · --color-primary/secondary/muted: text-primary/secondary/muted · --color-deep/surface/elevated: bg-deep/surface/elevated · --color-border: border-border · --color-card/card-strong: bg-card, bg-card-strong · --color-gold-tint: bg-[var(--color-gold-tint)] · --color-coral-tint: bg-[var(--color-coral-tint)]
## Plan colors (--pkg-*)
Growth green #22c55e --pkg-growth · Pro coral (alias --color-coral) --pkg-pro · Business violet #a855f7 --pkg-business · Personalizado amber #f59e0b --pkg-custom
