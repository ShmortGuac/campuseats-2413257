# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3
- Tool(s): Claude Code (only for the optional stretch task)
- What I asked for: Add a 600 ms delay before the vendors fetch using setTimeout, cleared in the effect's cleanup, and replace the "Loading menus…" text with a skeleton of grey cards.
- What I kept, changed or rejected, and why: I kept the setTimeout inside the existing useEffect with a cleanup that calls both clearTimeout and controller.abort(), so leaving the page or pressing Try again never starts a stale fetch. I kept the skeleton Loading component (2 vendor-sized and 4 menu-sized grey cards) and its CSS, because it reuses the existing card and grid classes.
- One thing the AI got wrong and how I fixed it: Nothing broke in the code, but its first check of the page miscounted the vendor cards because it also counted class names inside the CSS that Vite injects into the page. It re-checked by clicking through the app in a real browser instead.

## Week 3 (extra): CI/CD
- Tool(s): Claude Code
- What I asked for: Ideas for GitHub Actions / CI/CD, then to set up two of them: a workflow that runs lint and build on every push, and Playwright browser tests that run in CI and upload screenshots of each view.
- What I kept, changed or rejected, and why: I kept the workflow in `.github/workflows/ci.yml` (lint and build job, then a browser tests job), the Playwright config that tests the production build with `vite preview`, and five tests in `e2e/campuseats.spec.js` covering menu loading, the error and Try again state, switching vendors, the cart (qty merge, +/−, remove, badge, total, notes) and checkout validation. The tests read prices from the page instead of hard-coding them, so they still pass if I change my menu. I rejected the other ideas for now (GitHub Pages deploy, vendors.json checks, tag checklist, releases, daily special) to keep the project close to the lab sheet.
- One thing the AI got wrong and how I fixed it: Its first version of the test file used an empty `{}` destructuring pattern in `afterEach`, which ESLint rejected (`no-empty-pattern`). It changed the tests to collect console errors in a shared variable instead, and lint passed.

## Week 4: CI/CD and Vue-React Similarities
- Tool(s): Claude Code
- What I asked for: Helped me with drafting the updated CI/CD workflow of github actions which included eslint to catch any syntactical errors and playwright for automated testing before fully commiting the push on github. It also helped in understanding the code better, as I am originally a VueJS dev and learning React had me stumped, so I asked to convert the codebase entirely into a Vue project (this one is separate) to understand it better. 
- What I kept, changed or rejected, and why: - 
- One thing the AI got wrong and how I fixed it: Claude Code did not got anything wrong, everything is working smoothly. Even the Vue code is impressively clean.

## Week 5
- Tool(s): Claude Code
- What I asked for: I was behind on the Firebase labs, so I asked Claude Code to do Lab 5 on my own Week 4 code: `src/firebase.js`, `AuthProvider` and `useAuth()`, the login and register pages with friendly error messages, `ProtectedRoute` for the cart and orders, Log in / Log out in the Header, and the Week 5 step of my personal feature (order notes: guests see "Log in to add notes").
- What I kept, changed or rejected, and why: It kept my Week 4 structure (default exports, my `CartProvider` and order notes) and followed the lab sheet for the rest. My Firebase keys stay in `.env.local`, which `.gitignore` already covers through `*.local`.
- One thing the AI got wrong and how I fixed it: Nothing broke in this step; lint and the production build passed before the commit.

## Week 6
- Tool(s): Claude Code
- What I asked for: Lab 6 on my code: Firestore in `src/firebase.js`, a services layer (`src/services/vendors.js`, `src/services/orders.js`), the `/seed` page, live reads with `onSnapshot` for vendors, menus and my orders, orders written with `writeBatch` (one per vendor), change pickup time and cancel while the order is Received, and the Week 6 step of order notes (the note is saved inside each order line).
- What I kept, changed or rejected, and why: It added a second shop of my own (John Drinks, ids starting with my matric) so I can test ordering from two vendors. It removed the Week 3 Playwright tests and their workflow, because they tested menus loaded from `vendors.json` and a cart without login, which no longer exist; the lint and build workflow stays, and Vitest tests come in Week 8.
- One thing the AI got wrong and how I fixed it: Its first edit of `eslint.config.js` did nothing because the file has Windows line endings, so the Playwright block stayed in. It noticed when it printed the file and removed the block with a direct edit.

## Week 7
- Tool(s): Claude Code
- What I asked for: Lab 7: a `users/{uid}` profile with a role, `RoleRoute`, role links in the Header, apply as a vendor and admin approval (a batch that approves the shop and sets the owner's role), the vendor dashboard (live orders with status buttons, menu manager, open/closed), `firestore.rules` with TODO 4-6 finished, and the Week 7 step of order notes (vendors see each line's note; students cannot edit the items after ordering).
- What I kept, changed or rejected, and why: The lab's `useSubscription(subscribe, deps)` passes a variable as the effect's dependency list, which my ESLint setup (warnings fail CI) does not accept, so it takes one argument instead: `useSubscription(subscribeToMyVendor, user?.uid)`. Because of that the admin page uses `subscribeToVendorsByApproval(false)` instead of a separate pending function. Re-seeding keeps a shop's `ownerUid` if it already has one, instead of always setting it to null as the lab does, so I do not lose my vendor account's link to my shop.
- One thing the AI got wrong and how I fixed it: Nothing wrong showed up in the rules. After deploying, it checked them with a temporary test account (deleted afterwards): creating my own student profile, reading my own orders and a guest reading approved shops were allowed; making myself admin, changing a menu price, reading every order and a guest reading unapproved shops were all denied.

## Week 8
- Tool(s): Claude Code
- What I asked for: Lab 8: `memo` on `MenuItemCard` with an `onAdd` prop, `useCallback` and `useMemo` in `CartProvider`, `React.lazy` and `Suspense` for the dashboard, admin and seed pages, Vitest and React Testing Library with 13 tests in 4 files, Firebase Hosting with the single-page rewrite, and the Week 8 step of order notes (`cleanNote` and `orderItemsFromLines` in `src/features.js`, tested for a normal note, spaces only, a missing note and a long note).
- What I kept, changed or rejected, and why: Vitest is limited to `src/**/*.test.{js,jsx}`, and the GitHub workflow now runs lint, the tests and the build on every push. Notes are cut to 200 characters, and the note box has the same `maxLength`.
- One thing the AI got wrong and how I fixed it: The Week 6 reflection it first drafted described a bug that had not actually happened; it removed that paragraph before anything was pushed, so the report only uses real bugs.
