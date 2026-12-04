type Theme = "dark" | "light";

const storageKey = "ai-lab.theme";
let sessionTheme: Theme | undefined;

export const initializeThemeScript = `
  try {
    if (localStorage.getItem(${JSON.stringify(storageKey)}) === "light") {
      document.documentElement.dataset.theme = "light";
    }
  } catch {}
`;

export function getTheme(): Theme {
  if (sessionTheme) return sessionTheme;

  try {
    sessionTheme = localStorage.getItem(storageKey) === "light" ? "light" : "dark";
  } catch {
    sessionTheme = "dark";
  }

  return sessionTheme;
}

export function subscribeToTheme(onChange: () => void) {
  function synchronizeTheme() {
    const root = document.documentElement;
    const theme = getTheme();

    // The locale layout can replace the root attribute during navigation.
    if (root.dataset.theme !== theme) root.dataset.theme = theme;
    onChange();
  }

  const observer = new MutationObserver(synchronizeTheme);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  synchronizeTheme();

  return () => observer.disconnect();
}

export function toggleTheme() {
  const theme = getTheme() === "dark" ? "light" : "dark";
  sessionTheme = theme;
  document.documentElement.dataset.theme = theme;

  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The change still applies to the current page when storage is unavailable.
  }
}
