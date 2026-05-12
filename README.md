# AI Debugging Interview Challenge

This project intentionally contains multiple React and Next.js issues.

## Objective

Identify and fix:

- Hydration mismatch
- Infinite re-render
- Incorrect dependency arrays
- Server/client component issues
- Memory leaks
- Stale state problems
- Derived state anti-patterns

## Rules

You may use:

- ChatGPT
- Cursor
- Copilot
- Claude
- DevTools
- Google

## Evaluation Criteria

- Debugging skills
- React fundamentals
- Next.js architecture
- AI-assisted development workflow
- Code quality
- Communication
- Production thinking

## Start Project

```bash
npm install
npm run dev

---

# Suggested Interview Flow

## Part 1 — Initial Review (5 mins)
Ask candidate to explain what they notice.

## Part 2 — Debugging (20 mins)
Fix issues live.

## Part 3 — Refactoring (10 mins)
Improve architecture and performance.

## Part 4 — Discussion (10 mins)
Ask:

- Why did hydration mismatch happen?
- Why was infinite rerender happening?
- What causes stale closures?
- When should App Router use server components?
- How do you validate AI-generated fixes?

---

# Expected Senior-Level Improvements

Strong candidates may:

- Split server/client components
- Use useMemo instead of derived state
- Use refs for stale closures
- Add cleanup functions
- Improve architecture
- Use loading/error boundaries
- Explain React rendering lifecycle
- Discuss Suspense and RSC

---

# GitHub Setup

```bash
git init
git add .
git commit -m "AI debugging interview challenge"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main