# Futuristic Mathematics Calculator - SPEC.md

## 1. Concept & Vision

A cinematic, futuristic mathematics calculator that feels like it was designed for a sci-fi movie interface. The app combines a powerful scientific calculator with live graph visualization and a comprehensive formula library. Every interaction feels premium, with glassmorphic panels floating in a sea of particles and neon accents that pulse with life. This isn't just a calculator—it's a mathematical experience that makes users feel like they're operating advanced technology.

## 2. Design Language

### Aesthetic Direction
**Cyberpunk meets Elegance**: Dark, atmospheric backgrounds with glowing neon accents. Think Blade Runner 2049 meets Apple's design philosophy—futuristic but refined, not garish.

### Color Palette
- **Primary Background**: `#0a0a0f` (Deep space black)
- **Secondary Background**: `#12121a` (Elevated panels)
- **Glass Surface**: `rgba(255, 255, 255, 0.05)` with backdrop blur
- **Neon Cyan**: `#00f5ff` (Primary accent)
- **Neon Magenta**: `#ff00ff` (Secondary accent)
- **Neon Purple**: `#8b5cf6` (Tertiary accent)
- **Neon Green**: `#00ff88` (Success states)
- **Neon Red**: `#ff3366` (Error states)
- **Text Primary**: `#ffffff`
- **Text Secondary**: `rgba(255, 255, 255, 0.6)`
- **Text Muted**: `rgba(255, 255, 255, 0.3)`

### Typography
- **Primary Font**: 'Orbitron' (Headings, calculator display) - geometric, futuristic
- **Secondary Font**: 'Rajdhani' (Body text, buttons) - clean, modern
- **Monospace Font**: 'JetBrains Mono' (Formulas, equations)
- **Font Scale**: 12px / 14px / 16px / 20px / 28px / 40px / 56px

### Spatial System
- Base unit: 8px
- Spacing scale: 4px, 8px, 16px, 24px, 32px, 48px, 64px
- Border radius: 8px (small), 16px (medium), 24px (large), 50% (round)
- Glass blur: 20px backdrop-filter

### Motion Philosophy
- **Entrance**: Elements fade in with scale (0.95→1) and translate (20px→0), 600ms ease-out
- **Hover**: Scale 1.02, glow intensity increase, 200ms ease-out
- **Click**: Scale 0.98, then bounce back, 150ms
- **Calculator buttons**: Ripple effect from click point
- **Transitions**: 300ms ease-out default, 500ms for major changes
- **Particles**: Continuous slow drift, random parallax layers
- **Graph rendering**: Animated point-by-point drawing, 20ms per segment

### Visual Assets
- **Icons**: Custom SVG icons with glow effects, stroke-based design
- **Decorative**: Animated grid lines, floating geometric shapes
- **Particles**: Small glowing dots with varying opacity and size
- **Glows**: Box-shadow with color spread, radial gradients for spotlights

## 3. Layout & Structure

### Page Architecture
Single-page application with five main sections:

1. **Loading Screen** (initial)
   - Animated logo reveal
   - Progress bar with particle trail
   - Duration: 2.5 seconds

2. **Navigation Bar** (fixed top)
   - Logo with animated glow
   - Tab navigation: Calculator | Graph | Formulas | History
   - Theme toggle (right side)
   - Glassmorphic background

3. **Main Content Area** (dynamic panels)
   - Calculator Panel (default view)
   - Graph Panel (canvas-based visualization)
   - Formula Library Panel (searchable grid)
   - History Panel (timeline view)

4. **Floating Elements**
   - Custom cursor with trail effect
   - Particle background layer
   - Decorative grid overlay

5. **Footer** (minimal)
   - Keyboard shortcuts hint
   - Version info

### Responsive Strategy
- **Desktop (>1024px)**: Full layout, side-by-side panels where applicable
- **Tablet (768-1024px)**: Stacked panels, maintained animations
- **Mobile (<768px)**: Single column, simplified particles, touch-optimized buttons

## 4. Features & Interactions

### Smart Calculator
**Input Methods:**
- Click/tap on buttons
- Keyboard input (full support)
- Auto-complete suggestions as typing

**Operations:**
- Basic: +, -, ×, ÷
- Advanced: %, √, x², xʸ, 1/x, |x|
- Memory: MC, MR, M+, M-, MS

**Button States:**
- Default: Glass surface with subtle border
- Hover: Glow intensifies, slight scale up
- Active: Pressed effect, ripple animation
- Disabled: Reduced opacity, no interactions

**Display:**
- Main result with large typography
- Expression line above (smaller, scrollable)
- Cursor blinking animation
- Auto-format numbers (comma separators)

### Scientific Features
**Trigonometric:**
- sin, cos, tan, asin, acos, atan
- Mode toggle: DEG ↔ RAD (animated switch)

**Logarithmic:**
- log (base 10), ln (natural)
- 10ˣ, eˣ

**Other:**
- n! (factorial with visual feedback)
- π, e constants
- Parentheses with auto-pairing

### Graph System
**Equation Input:**
- Text field with syntax highlighting
- Real-time parsing feedback
- Support: x, sin, cos, tan, sqrt, log, ln, abs, pow, PI, E

**Visualization:**
- Canvas-based rendering
- Grid with adaptive scale
- Axis labels and tick marks
- Zoom controls (mouse wheel + buttons)
- Pan with drag

**Animations:**
- Initial render: draw from left to right
- Scale change: smooth zoom
- Equation change: fade transition

### Formula Library
**Categories:**
- Algebra (quadratic formula, etc.)
- Geometry (area, volume formulas)
- Trigonometry (identities, laws)
- Calculus (derivatives, integrals)
- Statistics (mean, std dev, combinations)
- Physics (kinematics, forces, energy)

**Interactions:**
- Category tabs with underline animation
- Search with real-time filtering
- Click formula → inserts into calculator
- Hover → shows formula description tooltip

**Layout:**
- Card grid with glass effect
- Staggered entrance animation
- Category icons with glow

### AI-like Frontend Features (Simulated)
**Step-by-Step Solving:**
- Complex operations show animated steps
- Number-by-number reveal animation
- Color-coded highlighting of current operation

**Smart Suggestions:**
- After entering number + operator, suggest common continuations
- After sin/, cos/, tan/ suggest parentheses
- Auto-close brackets

**Error Detection:**
- Real-time syntax validation
- Highlight problematic characters
- Helpful error messages with suggestions

**Auto-complete:**
- After typing 'sq', suggest 'sqrt('
- After 'log(', suggest base 10 or natural

**Calculation History:**
- Store last 50 calculations
- Timestamp each entry
- Click to restore calculation
- Delete individual or clear all

### Extra Features
**Keyboard Support:**
- Number keys: 0-9, .
- Operators: +, -, *, /, %, ^
- Functions: Enter (calculate), Backspace, Escape (clear)
- Scientific: s (sin), c (cos), t (tan), l (log), n (ln), q (sqrt), ! (factorial)

**Sound Effects:**
- Button clicks: Soft futuristic beep
- Calculate: Satisfying chime
- Error: Subtle warning tone
- Toggle: Slide switch sound
- All sounds: Generated via Web Audio API (no external files)

**Local Storage:**
- Save preferences (theme, mode, angle unit)
- Save calculation history
- Save custom formulas
- Auto-save on change

**Export:**
- Export history as formatted text
- Copy individual results to clipboard
- Download graph as PNG

**Themes:**
- Cyberpunk (default): Cyan/magenta
- Matrix: Green monochrome
- Aurora: Purple/pink/blue gradient
- Monochrome: White on black

## 5. Component Inventory

### Navigation Tab
- **Default**: Glass background, text with 60% opacity
- **Hover**: Text to 100%, underline slides in
- **Active**: Full opacity, cyan underline, slight glow
- **Transition**: 200ms ease-out

### Calculator Button
- **Size**: 60px × 60px (desktop), 50px × 50px (mobile)
- **Default**: Glass surface, subtle border glow
- **Hover**: Border glow intensifies, scale 1.05
- **Active**: Scale 0.95, glow color shift
- **Special buttons** (operators): Accent color glow
- **Disabled**: 30% opacity, no glow

### Display Panel
- **Background**: Heavier glass (more blur)
- **Main result**: 48px Orbitron, white
- **Expression**: 18px JetBrains Mono, 60% opacity
- **Cursor**: 2px cyan bar, blinking animation

### Graph Canvas
- **Background**: Subtle grid on dark surface
- **Axis**: White lines, 60% opacity
- **Grid**: White lines, 10% opacity
- **Curve**: Gradient stroke (cyan to magenta)
- **Glow**: Drop shadow on curve

### Formula Card
- **Size**: Full width, auto height
- **Default**: Glass surface, subtle glow
- **Hover**: Lift up (translateY -4px), glow intensify
- **Content**: Title, formula in styled box, brief description

### Search Input
- **Default**: Glass surface, subtle border
- **Focus**: Cyan border glow, expanded width
- **With content**: Clear button appears

### Toggle Switch
- **Size**: 48px × 24px
- **Off**: Gray track, left position
- **On**: Cyan track, right position
- **Transition**: 300ms spring animation

### Toast Notification
- **Position**: Bottom center
- **Appearance**: Glass panel with colored accent border
- **Animation**: Slide up, fade in, auto-dismiss after 3s
- **Types**: Success (green), Error (red), Info (cyan)

## 6. Technical Approach

### Architecture
- **Structure**: Single HTML file with linked CSS and JS
- **State Management**: Custom state object with event-driven updates
- **Rendering**: DOM manipulation with template literals
- **Canvas**: 2D context for graphs with requestAnimationFrame

### Performance Optimizations
- Debounced input handlers (100ms)
- Throttled resize handlers
- Canvas rendering optimization (offscreen buffer)
- CSS containment on animated elements
- Will-change for animated properties
- Lazy particle generation

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS custom properties (variables)
- ES6+ JavaScript features
- Web Audio API for sounds
- LocalStorage API

### File Structure
```
/futuristic-calculator
├── index.html    (Complete HTML structure)
├── style.css     (All styles with CSS variables)
└── script.js     (Full application logic)
```

### Key Implementation Details
- **Graph Rendering**: Parse mathematical expressions using custom parser, convert to plottable points
- **Sound Generation**: Web Audio API oscillators with ADSR envelopes
- **Animations**: CSS transitions + keyframes, JS for complex sequences
- **Storage**: JSON serialization to localStorage with versioning
- **Export**: Canvas toBlob for PNG, formatted strings for text
