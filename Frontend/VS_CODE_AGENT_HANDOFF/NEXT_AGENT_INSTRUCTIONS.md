# Instructions for the next VS Code agent
1. Read every file in `VS_CODE_AGENT_HANDOFF/` and `AGENTS.md`.
2. Inspect `package.json`, `tailwind.config.js`, `src/routes/AppRoutes.jsx`, then the pages and components.
3. Dependencies are installed, `package-lock.json` exists, and the production build succeeds. Home and Shop have been smoke-tested; a React cleanup crash and router future warnings were fixed.
4. Review REMAINING_TASKS.md and continue from item 2 onward in order.
5. Preserve completed work; edit pages rather than rebuilding them.
6. Follow FIGMA_DESIGN_GUIDE.md. If the `.fig` file is available in the repository root, use it; `figma-tools/README.md` explains offline parsing (Node 22+ for zstd).
7. Frontend only. Do not touch Node.js/Express/MongoDB. Do not invent API contracts: follow API_INTEGRATION_GUIDE.md.
8. Test each page in the browser against Figma at several widths before moving on; update CURRENT_PROGRESS.md, FUNCTIONALITY_STATUS.md and KNOWN_ISSUES.md as you go.
