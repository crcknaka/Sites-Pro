import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Visitor-facing text uses the short dash «–», never «—» (owner's rule since 2026-12-04:
  // Latvian does not use the long dash, and text with it reads as machine-written).
  // Comments are free; strings, template parts and JSX text are checked.
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: "Literal[value=/—/]", message: "Use the short dash «–», not «—», in visitor-facing text." },
        { selector: "TemplateElement[value.raw=/—/]", message: "Use the short dash «–», not «—», in visitor-facing text." },
        { selector: "JSXText[value=/—/]", message: "Use the short dash «–», not «—», in visitor-facing text." },
        // a hyphen between spaces used as a dash («SEO/GEO - redzamība»); calc() and other maths are left alone
        { selector: "Literal[value=/^(?![\\s\\S]*calc\\()[\\s\\S]*\\S - \\S/]", message: "Use the dash «–», not a hyphen between spaces, in visitor-facing text." },
        { selector: "TemplateElement[value.raw=/^(?![\\s\\S]*calc\\()[\\s\\S]* - \\S/]", message: "Use the dash «–», not a hyphen between spaces, in visitor-facing text." },
        { selector: "JSXText[value=/ - /]", message: "Use the dash «–», not a hyphen between spaces, in visitor-facing text." },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
