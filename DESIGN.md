# iMorgan Tab Hub Design Spec

## Visual Theme

Apple-inspired productivity dashboard: quiet, white, precise, and fast to scan. The interface should feel like a system utility rather than a content site.

## Color Palette

- Background: `#f5f5f7`
- Primary text: `#1d1d1f`
- Secondary text: `#6e6e73`
- Hairline border: `rgba(0, 0, 0, 0.08)`
- Primary action blue: `#0071e3`
- Success green: `#248a3d`
- Warning amber: `#bf6a02`
- Danger red: `#d70015`
- Card surface: `rgba(255, 255, 255, 0.86)`

## Typography

- Use system fonts: `-apple-system`, `BlinkMacSystemFont`, `SF Pro Text`, `Helvetica Neue`, `Arial`.
- Avoid decorative serif fonts.
- Letter spacing is `0`.
- Section titles use 20px, 600 weight.
- Card titles use 13-17px depending on density.

## Components

- Cards: 8px radius, white translucent surface, 1px hairline border, subtle hover shadow.
- Search fields: 36px height, 8px radius, blue focus ring.
- Badges: small rounded pills, blue for workflow classification.
- Frequent sites: compact icon + title + usage metadata.

## Layout

- Keep the dashboard dense but breathable.
- Current open tabs stay first.
- Recent continuous sites appear above bookmark classification.
- Bookmark classification appears below, searchable and grouped.

## Interaction

- Hover states should be restrained.
- Search filters immediately as the user types.
- No decorative gradients or heavy motion.

## Do Not

- Do not use beige/paper texture.
- Do not use large decorative hero sections.
- Do not hide user data behind pagination unless explicitly requested.
- Do not show excluded domains in tabs, history, or bookmarks.
