const browserGlobals = Object.fromEntries(
  [
    "window", "document", "navigator", "location", "localStorage", "sessionStorage",
    "setTimeout", "clearTimeout", "setInterval", "clearInterval",
    "requestAnimationFrame", "cancelAnimationFrame", "matchMedia", "performance",
    "MutationObserver", "IntersectionObserver", "URL", "FormData", "console",
    "jQuery", "$", "Modernizr", "classie", "Revealer", "CBPGridGallery",
    "Masonry", "imagesLoaded", "Popper", "bootstrap"
  ].map((name) => [name, "readonly"])
);

export default [
  {
    files: ["js/contact.js", "js/custom.js", "js/mobile-ui.js", "js/work.js", "js/menu.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: browserGlobals
    },
    rules: {
      "no-undef": "error",
      "no-unreachable": "error",
      "valid-typeof": "error",
      "no-constant-binary-expression": "error",
      "no-unused-vars": ["warn", { args: "none", varsIgnorePattern: "^_" }]
    }
  },
  {
    files: ["scripts/**/*.mjs", "tests/**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { console: "readonly", process: "readonly", URL: "readonly", setTimeout: "readonly" }
    },
    rules: {
      "no-undef": "error",
      "no-unreachable": "error",
      "valid-typeof": "error"
    }
  }
];
