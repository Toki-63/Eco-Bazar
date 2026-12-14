# AGENTS.md
Frontend-only React + Vite + Tailwind (JavaScript) project implementing the Ecobazar Figma design. The owner builds the Node/Express/MongoDB backend separately: NEVER create or modify backend code.
- Read `VS_CODE_AGENT_HANDOFF/` first (start with NEXT_AGENT_INSTRUCTIONS.md, REMAINING_TASKS.md).
- Commands: `npm install`, `npm run dev`, `npm run build`.
- API code only in `src/services`; base URL `import.meta.env.VITE_API_BASE_URL`; assumed contracts are documented and unconfirmed.
- Tokens in `tailwind.config.js`; follow Figma; no redesigns; every control must work; keep accessibility.
- Preserve finished pages; do not start from scratch; never commit .env.
- State: ~35% done, never built or browser-tested yet.
