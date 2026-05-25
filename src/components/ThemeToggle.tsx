import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { theme, setThemeName } = useTheme();

  return (
    <select
      className="theme-select"
      value={theme.name}
      onChange={(e) => setThemeName(e.target.value)}
    >
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="pikachu">Pikachu</option>
    </select>
  );
}

export default ThemeToggle;