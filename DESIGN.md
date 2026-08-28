# Design System: Cherrie Berry Dark Luxury

<!-- impeccable:design-schema 1 -->

## Visual Identity & Theme

The Cherrie Berry Coonoor digital menu uses a high-contrast **Atmospheric Dark Luxury** theme designed for ambient hill-station dining environments. Deep obsidian and slate-charcoal background surfaces are accented by warm metallic gold, amber glow highlights, and editorial serif typography.

## Color Palette

### Base Canvas & Surfaces
- **Background Main**: `#0B0B0E` (Deep Obsidian / Charcoal)
- **Background Header / Sticky Bar**: `#0E0D12` (95% opacity with backdrop blur)
- **Frame Card Container**: `#131217` to `#100E15` (Linear gradient dark glass)
- **Card Hover / Elevated Surface**: `#1A1822` / `#1D1A25`

### Accent & Metallic Tokens
- **Gold Accent (Primary)**: `#D4A059` (Warm metallic gold)
- **Gold Glow (Highlights)**: `#E5AD67` (Warm amber glow)
- **Gold Dark (Muted)**: `#A8783B`
- **Gold Border**: `rgba(212, 160, 89, 0.22)` (Ultra-fine metallic border)

### Typography Colors
- **Text Title**: `#F7F3EC` (Warm off-white display serif)
- **Text Main Body**: `#DDD6CE` (Readable soft warm taupe)
- **Text Muted**: `#9E9388` (Muted silver-taupe)
- **Price Tag**: `#E5AD67` (Gleaming gold prices)

## Typography System

- **Headings & Titles (`font-serif`)**: `'Playfair Display', Georgia, serif`
- **Display & Badge Captions (`font-display`)**: `'Cinzel', serif`
- **Body & Controls (`font-sans`)**: `'Outfit', system-ui, sans-serif`
- **Price Tags & Numbers (`font-mono`)**: `'JetBrains Mono', monospace`

## Key UI Components

1. **Header Arch Badge**: Elegant centered brand typography with gold accent lines and established year emblem.
2. **Category Switcher & Nav**: Floating dark glass pills with active gold gradient fill (`from-[#D4A059] to-[#C28C47]`) and glowing indicators.
3. **Menu Section Cards (`.menu-frame`)**: Dark glassmorphic container with 1px fine gold border and subtle radial background grain (`.bg-subtle-grain`).
4. **Dotted Leader (`.dotted-leader`)**: Gold dotted connector linking item name to price tag.
5. **Search & Quick-Jump Drawer**: Full-height dark glass drawer with category breakdown and keyboard shortcut (`/`, `Ctrl+K`) search modal.
