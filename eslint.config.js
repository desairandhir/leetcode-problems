const js = require("@eslint/js");

module.exports = [
  js.configs.recommended,
  {
    files: ["eslint.config.js", "problems/**/*.js", "scripts/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        __dirname: "readonly",
        console: "readonly",
        module: "readonly",
        require: "readonly",
      },
    },
  },
];
