import js from "@eslint/js";
import vue from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
  // 忽略目录
  {
    ignores: ["dist", "node_modules", "public", "*.log", "pnpm-lock.yaml"],
  },

  // JS 推荐规则
  js.configs.recommended,

  // Vue 推荐规则
  ...vue.configs["flat/recommended"],

  // Vue 文件解析
  {
    files: ["**/*.vue"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        ...globals.browser,
      },
    },
  },

  // JS 文件
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "off",
    },
  },

  // 自定义规则
  {
    rules: {
      "vue/multi-word-component-names": "off",
      "vue/no-unused-vars": "warn",
    },
  },

  // 必须最后：关闭与 Prettier 冲突的规则
  prettier,
];
