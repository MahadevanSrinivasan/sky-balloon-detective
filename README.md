# 🎈 Sky-Balloon World Detective

An interactive, self-contained HTML5 Canvas + WebAudio 3D geography and dinosaur-fossil detective game built for 8-year-olds (zero external CDNs, works on desktop & touch devices).

## Features
- **Interactive 3D Spinning Earth Globe**: Orthographic 3D-projected Earth with deep-space starfield, glowing atmospheric limb halo, stylized continents with biome coloring (forests, Sahara/Arabian/Outback deserts, polar ice), lat/lon graticule, drifting translucent clouds, and clickable glowing country pins.
- **Animated Hot-Air Balloon**: Striped red/gold/cyan balloon with glowing burner flame that flies along a true 3D spherical great-circle arc with a golden dotted trail and smooth camera auto-tracking.
- **20 Real Countries Across All 6 Continents**: Every country includes its capital, crisp vector SVG flag, biome, landmark, 2 kid-friendly detective clues, and a real dinosaur fossil or prehistoric discovery (e.g., *T-Rex* in the USA, *Fukuisaurus* in Japan, *Argentinosaurus* in Argentina, *Spinosaurus* in Egypt, *Velociraptor* in Mongolia, *Muttaburrasaurus* in Australia, *Baryonyx* in the UK).
- **Detective Mode & Explore Mode**:
  - **Detective Mode**: Crack clues, use progressive hints (`Continent` → `Capital` → `Radar Beacon`), build streaks, and receive gentle cardinal-direction guidance on wrong guesses.
  - **Explore Mode**: Freely spin Earth and fly to any country to read its facts and collect stamps.
- **World Passport**: Tracks all `0/20` country stamps in `localStorage` with continent progress bars and clickable collected stamps.
- **Procedural WebAudio**: Gentle burner whoosh, pin hover blip, hint chime, discovery fanfare, and mute toggle (`M`).

## Controls
- **Mouse / Touch Drag**: Spin the 3D Earth globe
- **Arrow Keys / WASD**: Spin the globe
- **Click / Tap Pin**: Fly your hot-air balloon to that country
- **`H`**: Reveal next hint
- **`P`**: Open/close World Passport
- **`M`**: Toggle sound mute
- **`Esc`**: Close open modal

## Deterministic Screenshot Hooks
Open `index.html` with any of these query parameters:
- `?shot=title` — Title overlay over the glowing 3D Earth & starfield
- `?shot=globe` — Active Detective Mode with balloon mid-flight along a golden arc toward Japan
- `?shot=discovery` — Discovery Celebration card + confetti showing Japan & *Fukuisaurus*
- `?shot=passport` — World Passport modal open with 10 collected country stamps & continent progress bars
