const THEME_STORAGE_KEY = "nvim_theme";
const THEME_DARK = "dark";
const THEME_LIGHT = "light";

let currentTheme = THEME_DARK;
let isAltMemeVisible = false;
let shortcutBuffer = "";
let shortcutResetTimer;

// Keyboard shortcuts — hh → home, aa → about
document.addEventListener('keydown', (e) => {
  shortcutBuffer += e.key.toLowerCase();

  if (shortcutBuffer.endsWith("hh")) {
    window.location.href = "index.html";
  }

  if (shortcutBuffer.endsWith("aa")) {
    window.location.href = "about.html";
  }

  // Reset after 1s of inactivity
  clearTimeout(shortcutResetTimer);
  shortcutResetTimer = setTimeout(() => {
    shortcutBuffer = "";
  }, 1000);
});

// Theme
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  currentTheme = theme;

  const logo = document.getElementById("nvim_logo");
  if (!logo) {
    return;
  }

  logo.src = theme === THEME_DARK ? "src/nvim2.png" : "src/nvim1.png";
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const isValidTheme = savedTheme === THEME_LIGHT || savedTheme === THEME_DARK;
  const initialTheme = isValidTheme ? savedTheme : THEME_DARK;
  applyTheme(initialTheme);
}

// Home page — nvim button toggles theme
function changeButtonPressed() {
  const nextTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
  applyTheme(nextTheme);
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
}

function changeImageHome() {
  changeButtonPressed();
}

// About page — toggle meme
function changeMeme() {
  const memeImage = document.getElementById("meme");
  if (!memeImage) {
    return;
  }

  isAltMemeVisible = !isAltMemeVisible;
  memeImage.src = isAltMemeVisible ? "src/pic6.webp" : "src/pic4.jpg";
}

initializeTheme();