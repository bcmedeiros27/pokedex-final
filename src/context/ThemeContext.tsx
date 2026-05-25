import { createContext, useContext, useState, type ReactNode } from "react";

type Theme = {
  name: string;
  background: string;
  text: string;
  card: string;
  button: string;
};

type ThemeContextType = {
  theme: Theme;
  setThemeName: (name: string) => void;
};

const themes: Record<string, Theme> = {
  light: {
    name: "light",
    background: "#f5f5f5",
    text: "#222222",
    card: "#ffffff",
    button: "#ef5350",
  },
  dark: {
    name: "dark",
    background: "#121212",
    text: "#f5f5f5",
    card: "#1f1f1f",
    button: "#42a5f5",
  },
  pikachu: {
    name: "pikachu",
    background: "#fff8d6",
    text: "#2d2d2d",
    card: "#ffffff",
    button: "#f4c430",
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [themeName, setThemeName] = useState<string>("light");

  const theme = themes[themeName];

  return (
    <ThemeContext.Provider value={{ theme, setThemeName }}>
      <div
        style={{
          background: theme.background,
          color: theme.text,
          minHeight: "100vh",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}