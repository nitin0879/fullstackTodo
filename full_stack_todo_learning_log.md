# Full-Stack Todo — Learning & Mentor Log

## Progress Snapshot

- **Stage 0 (Hello World + Tailwind):** Completed
- **Stage 1 (Add & Render Tasks):** Completed
- **Stage 2 (Toggle, Delete, Filter & Split Components):** Completed
- **Stage 2.5 (Frontend Tailwind Polish):** Completed (Dec 5, 2026)
- **Stage 3 (Backend Setup, MongoDB & `Todo` Model):** Completed (Dec 6, 2026)
- **Stage 4 (CRUD API Controllers & Routes):** Code Complete (Dec 7, 2026) — _API Client Gate Pending_
- **Current Stage:** Stage 4 Gate (5-min API test) → Stage 5 (Connect Frontend to Backend)

---

## Stage 1: Mistake-to-Fix Log (`App.jsx` v1 to v17)

1. **Broken HTML Nesting**
   - _Mistake:_ Placed the text input inside the submit button, later wrapped the whole task list inside a form label, and tried to wrap text inside a self-closing checkbox input.
   - _How you solved it:_ Placed the input and button side-by-side inside a form, switched the list wrapper to an unordered list, and learned that HTML inputs are void (self-closing) elements.

2. **Mixing Typing and Submitting**
   - _Mistake:_ Tried to update `todos` and clear `inputText` inside the input's change handler, and later trimmed whitespace inside `onChange` (which erased spaces between words).
   - _How you solved it:_ Split the flow into two separate loops—typing only updates `inputText`, while submitting handles trimming, saving, and clearing.

3. **Missing Event Parameter & Wrong Form Event**
   - _Mistake:_ Used the event object without accepting it in the function parameters, forgot to stop the browser's default page reload, and attached `onClick` to the form (causing it to auto-submit every time you clicked the input box).
   - _How you solved it:_ Accepted the event parameter, prevented default browser reload, and moved the handler to the form's `onSubmit` event.

4. **Direct State Reassignment & Wrong State Types**
   - _Mistake:_ Tried to clear `inputText` by reassigning it directly (crashing because it is a `const`), and passed a setter function or raw string directly into `setTodos`.
   - _How you solved it:_ Used `setInputText` to clear the box and passed `setTodos` a brand-new array containing structured task objects.

5. **JavaScript Syntax & Edge-Case Traps**
   - _Mistake:_ Placed spread dots after the array name, wrapped `crypto.randomUUID()` in extra curly braces inside an object, checked for empty input _before_ trimming (letting spaces sneak through), and used `!false` (marking new tasks as already completed).
   - _How you solved it:_ Put the new task object first followed by the spread of existing `todos`, called `crypto.randomUUID()` directly, saved the trimmed text into a variable _before_ the empty check, and set `completed` to plain `false`.

6. **Unreachable Code & Nested Component Bugs**
   - _Mistake:_ Placed `console.log` after `return`, defined a nested `ListTodos` component inside `App`, forgot to `return` the mapped array, and checked `!todos` (which is always false for an empty array).
   - _How you solved it:_ Moved logs above `return`, removed the nested component, and checked whether the array length equals zero.

7. **Conditional Rendering Inside JSX**
   - _Mistake:_ Tried to write an `if / else` block directly inside JSX curly braces.
   - _How you solved it:_ Used a ternary operator inside JSX (copy-pasted from AI this time—flagged to practice writing independently in Stage 2).

8. **Tailwind Flexbox Power Switch**
   - _Mistake:_ Added `flex-col`, `items-center`, and `justify-center` without adding `flex`, so the browser ignored them.
   - _How you solved it:_ Added `flex` and `min-h-screen` to activate flex centering.

---

## Stage 2: Mistake-to-Fix Log (`App.jsx`, `TodoForm.jsx`, `TodoItems.jsx`)

1. **Handler Naming, Input Mismatch & Plural vs. Singular (`onToggle`)**
   - _Mistake:_ Mismatched `toggleComplete` vs. `onToggle`, expected an event `e` instead of `todoId`, and read `done`, `id`, and `title` off the plural `todos` array instead of the singular `todo` item.
   - _How you solved it:_ Aligned the handler name to `onToggle`, passed `todo.id` into it, and switched to singular `todo` inside the list map.

2. **Missing `return` in `setTodos` & Immutable Array Updates**
   - _Mistake:_ Left out `return` inside the `setTodos` curly-brace callback (turning `todos` into `undefined` and crashing `.length`), tried using `.find`, and wrapped mapped items in extra array brackets.
   - _How you solved it:_ Named the callback parameter `prevTodos`, returned `prevTodos.map(...)`, spread `{ ...todo, done: !todo.done }` for the matching task, and returned non-matching tasks unchanged.

3. **Infinite Re-Render Loop & Wrong Button Event (`onDelete`)**
   - _Mistake:_ Called `onDelete(todo.id)` directly during render instead of passing a function (triggering `Too many re-renders`), used `onSubmit` on a button instead of `onClick`, and used `===` in `.filter` (keeping only the clicked task).
   - _How you solved it:_ Wrapped `onDelete(todo.id)` inside an arrow function on `onClick`, and flipped the filter condition to `todo.id !== todoId`.

4. **Tailwind `gap` Not Taking Effect**
   - _Mistake:_ Added `gap` classes to the form and list item without making them flex or grid containers.
   - _How you solved it:_ Added `flex` alongside `gap-x-4` and `gap-4` so spacing applied cleanly.

5. **Filter Tabs Mental Model & Derived Values (`visibleTodos`, `activeCount`)**
   - _Mistake:_ Initially built static `<label>` scoreboards using manual `let` counters inside `.filter` (and hit the JS comma-separated `let` initialization quirk) instead of clickable view tabs.
   - _How you solved it:_ Connected it to the Amazon filter mental model—added `filter` state (`"all"`, `"active"`, `"completed"`) controlled by 3 buttons, derived `lenActive`/`lenCompleted` directly with `.filter(...).length`, and derived `visibleTodos` without extra `useState` (using `!todo.done` for active and `return true` for all).

6. **React Props Destructuring & `key` Placement**
   - _Mistake:_ Omitted curly braces around component parameters (causing `setInputText is not a function`), forgot to pass props from `App.jsx`, and placed `key` inside `TodoItems.jsx` instead of in `App.jsx`'s map.
   - _How you solved it:_ Destructured `{ inputText, setInputText, onSubmitclick }` and `{ todo, onToggle, onDelete }`, passed all props down from `App.jsx`, and placed `key={todo.id}` on `<TodoItems />`.

---

## Stage 2.5: Frontend Tailwind Polish (Dec 5, 2026)

1. **Dynamic `className` Syntax & State Check (Filter Pills)**
   - _Mistake:_ Used double quotes with `{{ ... }}` inside `className`, called `filter("all")` like a function instead of comparing state, added an extra `active:` label inside the ternary, and put `hover:bg-neutral-300` on the base button (turning the black active tab gray on hover).
   - _How you solved it:_ Switched to JSX curly braces with template literals (`` `${...}` ``), compared `filter === "all"`, kept the ternary to clean quoted strings, and moved `hover:` into the inactive branch.

2. **Card Centering, Input & Submit Styling**
   - _What you built:_ Centered the white card (`w-full max-w-md`) on the warm `#f4f1ea` canvas, styled the pill-shaped filter tabs, and built the `flex` input/submit row (`flex-1` input + `shrink-0` terracotta button).

3. **Copy-Paste Flag (`<ul>` & `TodoItems.jsx` Styling)**
   - _What happened:_ Copy-pasted the Tailwind classes and trash SVG for the `<ul>` (`divide-y`) and `TodoItems` (`justify-between`, `line-through`, `accent-*`) from an outside chat instead of writing them from docs.
   - _Takeaway:_ Keep styling questions inside zero-code mode or docs-only mode so you don't accidentally get handed full files (and ignore out-of-scope suggestions like `localStorage` or extra color-swatch state).

---

## Stage 3: Mistake-to-Fix Log (Backend Setup, MongoDB & `Todo` Model — Dec 6, 2026)

1. **Manual Node/Express Setup vs. Vite Scaffolding**
   - _Mistake:_ Ran `npm install` before initializing `package.json`, expecting a Vite-style CLI generator for Express.
   - _How you solved it:_ Initialized `package.json` manually, enabled ES Modules (`"type": "module"`), installed `express`, `mongoose`, `dotenv`, `cors`, and `nodemon`, and created `src/db/`, `src/models/`, `.env`, and `.gitignore`.

2. **Env Naming, CORS Origin & Atlas Database Creation**
   - _Mistake:_ Mismatched `MONGODB_URI` vs. `MONGO_URI`, entered only the port (`5173`) and later a trailing slash (`http://localhost:5173/`) in `CORS_ORIGIN`, and started creating the database manually in MongoDB Atlas UI.
   - _How you solved it:_ Matched env variable names, set `CORS_ORIGIN` to the exact origin URL without a trailing slash, added `DB_NAME = "Todo"` in `src/constants.js` (appended with `/` in `mongoose.connect`), and learned that MongoDB/Mongoose create the database and `todos` collection automatically on first write.

3. **ESM Default vs. Named Imports**
   - _Mistake:_ Used curly braces (`{ connectDB }`, `{ app }`) in `src/index.js` when both modules used `export default`.
   - _How you solved it:_ Switched to default imports without curly braces.

4. **Express JSON Middleware & `dotenv` ESM Load Order**
   - _Mistake:_ Confused Express's built-in JSON parser with `cookie-parser`, couldn't find it in the Express "Using Middleware" guide (it lives in the 5x API Reference), and initially loaded `dotenv.config()` _after_ ES module imports ran (leaving `CORS_ORIGIN` undefined during `app.js` evaluation).
   - _How you solved it:_ Configured the dev script with `nodemon -r dotenv/config src/index.js` so `.env` loads before any module executes, and verified both MongoDB Atlas and Express port `8000` boot cleanly.

5. **Mongoose Schema Types & Model Export**
   - _Mistake:_ Wrote lowercase `string`, used `Boolean` as a property key instead of `{ type: Boolean, default: false }`, and forgot to compile and export the model with `mongoose.model`.
   - _How you solved it:_ Fixed the capitalized `String`/`Boolean` constructors, enabled `{ timestamps: true }`, exported `Todo`, and intentionally named the boolean `done` to match the React frontend (`todo.done`).

6. **From Reference Boilerplate to Solo Rewrite**
   - _What happened:_ Initially referenced `chai-aur-backend` boilerplate for `app.js`, `index.js`, and `db/index.js`, then went back, rewrote all 5 backend files from scratch, and clarified how `dotenv` and `cors({ credentials: true })` work.

---

## Stage 4: Mistake-to-Fix Log (CRUD API — `todo.controller.js`, `todo.routes.js`, `app.js` — Dec 7, 2026)

1. **`getTodos` Query, Unused `req` & Response Chaining**
   - _Mistake:_ Passed bare `createdAt` into `Todo.find()`, sorted by `id` instead of `_id`, called `error.message()` like a function, and called `res.status(500)` without chaining `.json(...)`.
   - _How you solved it:_ Called `Todo.find().sort({ _id: -1 })`, used `_` for the unused `req` parameter while preserving parameter position, and chained `res.status(...).json(...)` with `error.message`.

2. **`createTodo` Body Parsing, Validation & Status Codes**
   - _Mistake:_ Treated `req.body` as a raw string instead of destructuring `title`, called `mongoose.create` instead of `Todo.create`, omitted the `typeof title !== "string"` check, and returned `400` in the `catch` block.
   - _How you solved it:_ Destructured `{ title }` from `req.body || {}`, validated both string type and trimmed non-empty text (`400`), saved via `Todo.create`, and returned `201` on success / `500` in `catch`.

3. **`updateTodo` & `deleteTodo` Validation Bugs**
   - _Mistake:_ Called `isValidObjectId` on `Todo` instead of `mongoose`, used an invalid `$title` MongoDB operator, passed the `deleteTodo` function instead of the deleted document, and returned `404` on delete success.
   - _How you solved it:_ Checked `mongoose.isValidObjectId(req.params.id)` (`400`), built a validated `updates` object for `title` and `done` with `{ new: true, runValidators: true }`, and returned `200` with the updated/deleted document (`404` if not found).

4. **Express Router & Node ESM Import Rules**
   - _Mistake:_ Omitted `.js` extensions on local imports in `app.js` and `todo.routes.js` (Node ESM requires them, unlike Vite), mismatched `getTodo` vs. `getTodos`, and forgot `/:id` on `router.patch`.
   - _How you solved it:_ Added `.js` extensions, matched all 4 controller names, mapped `GET`/`POST` on `/` and `PATCH`/`DELETE` on `/:id` via `express.Router()`, and mounted `express.json()` _above_ `/api/todos` in `src/app.js`.

5. **Workflow & Copy-Paste Flag**
   - _What happened:_ Finished all Stage 4 code in ~85 minutes on the timer. Used ChatGPT as a syntax cross-reference and copied/coded along on the `updateTodo` validation block and `todo.routes.js`.
   - _Takeaway:_ Keep the 2-minute habit of explaining any copied block in plain English (e.g., why `updateTodo` builds a separate `updates` object instead of passing `req.body` directly).

---

## Mentor Takeaway & Next Steps

- **What to remember:** You now have a complete Express + Mongoose REST API (`GET`, `POST`, `PATCH /:id`, `DELETE /:id`) with `ObjectId` checks and input validation.
- **First 5 minutes tomorrow (before Stage 5 React):**
  1. Quick polish in `todo.controller.js`: fix the `"title is required"` typo and change the two `404` responses from `message` to `error` so every API error uses one consistent key.
  2. **Run the skipped Stage 4 Gate:** Start your backend server and test all 4 routes (`201`, `200`, `400`, `404`) in Bruno, Postman, Thunder Client, or `curl`—catching any backend typo now saves a lot of confusion once React starts calling it.
  3. Update `CURRENT STAGE` in `AGENTS.md` to **Stage 5** (`Connect Frontend to Backend`), then replace React's local-only `todos` state with `fetch` calls to `/api/todos` (remembering MongoDB uses `_id`, not `id`).
