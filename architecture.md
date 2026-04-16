# Nzeru Architecture

## Information architecture

Nzeru is organized around a single product flow:

1. Learn
2. Use
3. Verify
4. Govern

This flow is cross-cut by four audience pathways:

- Student
- Teacher / Lecturer
- Researcher
- Institution

## Route structure

- `/` home and platform framing
- `/start-here` beginner orientation
- `/pathways` role-based guidance
- `/toolkits` toolkit library
- `/toolkits/[slug]` shared toolkit detail template
- `/practice-lab` lightweight judgment-oriented exercises
- `/integridade` principle-led ethics and integrity framework
- `/institucional` institutional starter kit
- `/recursos` resource hub
- `/sobre` collective platform framing

## Component philosophy

- Shared layout before page-specific decoration
- Reusable cards before one-off page blocks
- Strong section hierarchy to reduce beginner confusion
- Calm editorial design over dashboard density
- Accessible, semantic structure and mobile-first spacing

## Content and data structure

The scaffold keeps reusable seeded content in `data/`:

- `toolkits.ts`
- `roles.ts`
- `principles.ts`
- `resources.ts`
- `pathways.ts`

This allows:

- consistent language across pages
- reuse in cards, lists, filters, and dynamic routes
- future migration to CMS or API without rebuilding the UI system

## Future expansion ideas

- localization layer for PT / EN content switching
- downloadable files and real resource inventory
- richer pathway progress states
- toolkit bookmarking or saved learning journeys
- institutional policy builder and workshop modules
