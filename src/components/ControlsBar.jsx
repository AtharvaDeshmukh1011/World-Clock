const HOUR_CYCLES = ['12', '24']
const ANIMATION_OPTIONS = [
  { value: 'tick', label: 'Tick' },
  { value: 'smooth', label: 'Smooth' },
]

export default function ControlsBar({
  theme,
  onThemeChange,
  hourCycle,
  onHourCycleChange,
  animationMode,
  onAnimationModeChange,
}) {
  return (
    <div className="controls-bar" role="group" aria-label="Display settings">
      {/* The label names the theme the button switches to. */}
      <button
        type="button"
        className="controls-bar__button"
        title="Toggle color theme"
        onClick={() => onThemeChange(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>

      {/* 12h / 24h display for every digital clock. */}
      <div className="controls-bar__segmented" role="radiogroup" aria-label="Time format">
        {HOUR_CYCLES.map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={hourCycle === value}
            className={hourCycle === value ? 'is-active' : ''}
            onClick={() => onHourCycleChange(value)}
          >
            {value}h
          </button>
        ))}
      </div>

      {/* Tick jumps once per second; Smooth sweeps continuously. */}
      <div className="controls-bar__segmented" role="radiogroup" aria-label="Second hand animation">
        {ANIMATION_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={animationMode === opt.value}
            className={animationMode === opt.value ? 'is-active' : ''}
            onClick={() => onAnimationModeChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
