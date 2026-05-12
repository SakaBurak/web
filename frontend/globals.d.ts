// Side-effect CSS imports are valid in Next.js but TypeScript >= 6 wants
// an explicit module declaration. This shim lets `import "./globals.css"`
// type-check without changing runtime behaviour.
declare module "*.css";
