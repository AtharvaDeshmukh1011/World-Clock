# World Clock Dashboard

An advanced real-time world-clock dashboard built with React + Vite. It combines
analog and digital clocks, multi-region timezone management, alarms, and dynamic
UI controls in a single responsive interface with smooth, performance-friendly
animation.

## Features

- Analog (SVG) and digital clocks sharing one shared, tick-synchronized time source
- Add/remove any IANA timezone to a responsive world-clock grid, with UTC offset and zone abbreviation shown per card
- Alarms with labels, per-alarm timezone, enable/disable toggle, and audible (Web Audio) + visual alerts when triggered
- Light/dark theme, 12h/24h time format, and smooth-sweep vs classic-tick second hand — all persisted to `localStorage`
- Pauses its ticking timer when the browser tab is hidden, and respects `prefers-reduced-motion`

## Requirements

- Node.js 18 or newer
- npm

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

```bash
npm run build    # production build to dist/
npm run preview  # preview the production build locally
```

## Deployment

`npm run build` writes static files to `dist/`. Upload that folder to any
static host.

## Controls

- **Dark mode / Light mode:** switch the color theme.
- **12h / 24h:** choose the digital time format.
- **Tick / Smooth:** choose how the second hand moves.

## Usage tips

- Click or press any key once after loading so the browser allows alarm sounds.
- Search by city or IANA name (e.g. `Tokyo` or `Asia/Tokyo`) to add a clock.
- Alarms only fire while the page is open in a browser tab.

## Project structure

```
src/
  components/  UI components (clocks, alarms, controls)
  context/     shared ticking time provider
  data/        curated timezone list and defaults
  hooks/       useNow, useLocalStorage, useAlarmScheduler
  utils/       Intl-based time helpers and Web Audio beep
```

## Tech stack

- React 18 + Vite
- Only two runtime dependencies: `react` and `react-dom`
- Plain CSS (custom properties for theming)
- `Intl.DateTimeFormat` / `Intl.supportedValuesOf` for all timezone math — no external date library
- Web Audio API for alarm tones — with zero external audio sets

## Data storage

Settings, clocks, and alarms are saved in `localStorage` under keys prefixed
with `wcd:` (`wcd:theme`, `wcd:hourCycle`, `wcd:animationMode`, `wcd:zones`,
`wcd:alarms`). Clear site data to reset the app.

## Accessibility

The time format and animation controls are radio groups, and every alarm
action has a screen-reader label. Motion is reduced when the system asks for it.

## Browser support

Any modern evergreen browser. Older browsers without `Intl.supportedValuesOf`
fall back to a curated list of common timezones.

## Timezone data

Timezone and daylight-saving rules come from the browser's built-in data, so
they stay current as the browser updates. No timezone database is bundled.

## Troubleshooting

- **No alarm sound:** click or press a key on the page once, then try again.
- **Clock shows the wrong time:** check your computer's clock and timezone.

## Roadmap

- Snooze button for alarms
- Drag to reorder clocks
- Repeat alarms on chosen weekdays

## Contributing

Open an issue or pull request. Keep changes small and run `npm run build`
before submitting.

## Author

Atharva Deshmukh
