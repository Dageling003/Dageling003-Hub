const isDark =
  localStorage.theme === "dark" ||
  (!("theme" in localStorage) &&
    matchMedia("(prefers-color-scheme: dark)").matches);
document.documentElement.classList.toggle("dark", isDark);
