import { useTheme } from '../../lib/themeContext';

const MODES = [
  ['system', 'Auto'],
  ['light', 'Light'],
  ['dark', 'Dark'],
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const nextIndex = (MODES.findIndex(([m]) => m === theme) + 1) % MODES.length;
  const [nextMode] = MODES[nextIndex];
  const currentLabel = MODES.find(([m]) => m === theme)?.[1] || 'Auto';

  return (
    <button
      type="button"
      className="theme-toggle-btn"
      onClick={() => setTheme(nextMode)}
      aria-label={`Theme: ${currentLabel}. Switch to ${nextMode} theme`}
      title={`Theme: ${currentLabel} (click to switch)`}
    >
      <span className="theme-toggle-dot" aria-hidden="true" />
      <span>{currentLabel}</span>
    </button>
  );
}
