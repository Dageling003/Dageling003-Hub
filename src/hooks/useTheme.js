import { ref } from "vue";

const isDark = ref(document.documentElement.classList.contains("dark"));

export function useTheme() {
  const toggle = () => {
    isDark.value = !isDark.value;
    document.documentElement.classList.toggle("dark", isDark.value);
    localStorage.theme = isDark.value ? "dark" : "light";
  };

  const setLight = () => {
    isDark.value = false;
    document.documentElement.classList.remove("dark");
    localStorage.theme = "light";
  };

  const setDark = () => {
    isDark.value = true;
    document.documentElement.classList.add("dark");
    localStorage.theme = "dark";
  };

  return { isDark, toggle, setLight, setDark };
}
