# Full-Stack Todo — Learning & Mentor Log

## Progress Snapshot

* **Stage 0 (Hello World + Tailwind):** Completed
* **Stage 1 (Add & Render Tasks):** Completed
* **Stage 2 (Toggle, Delete, Filter & Split Components):** Completed
* **Stage 2.5 (Frontend Tailwind Polish):** Completed (Dec 5, 2026)
* **Stage 3 (Backend Setup, MongoDB & `Todo` Model):** Completed (Dec 6, 2026)
* **Current Stage:** Ready for Stage 4 (CRUD API Routes & API Client Testing)

---

## Stage 1: Mistake-to-Fix Log (`App.jsx` v1 to v17)

1. **Broken HTML Nesting**
   * *Mistake:* Placed the text input inside the submit button, later wrapped the whole task list inside a form label, and tried to wrap text inside a self-closing checkbox input.
   * *How you solved it:* Placed the input and button side-by-side inside a form, switched the list wrapper to an unordered list, and learned that HTML inputs are void (self-closing) elements.

2. **Mixing Typing and Submitting**
   * *Mistake:* Tried to update `todos` and clear `inputText` inside the input's change handler, and later trimmed whitespace inside `onChange` (which erased spaces between words).
   * *How you solved it:* Split the flow into two separate loops—typing only updates `inputText`, while submitting handles trimming, saving, and clearing.

3. **Missing Event Parameter & Wrong Form Event**
   * *Mistake:* Used the event object without accepting it in the function parameters, forgot to stop the browser's default page reload, and attached `onClick` to the form (causing it to auto-submit every time you clicked the input box).
   * *How you solved it:* Accepted the event parameter, prevented default browser reload, and moved the handler to the form's `onSubmit` event.

4. **Direct State Reassignment & Wrong State Types**
   * *Mistake:* Tried to clear `inputText` by reassigning it directly (crashing because it is a `const`), and passed a setter function or raw string directly into `setTodos`.
   * *How you solved it:* Used `setInputText` to clear the box and passed `setTodos` a brand-new array containing structured task objects.

5. **JavaScript Syntax & Edge-Case Traps**
   * *Mistake:* Placed spread dots after the array name, wrapped `crypto.randomUUID()` in extra curly braces inside an object, checked for empty input *before* trimming (letting spaces sneak through), and used `!false` (marking new tasks as already completed).
   * *How you solved it:* Put the new task object first followed by the spread of existing `todos`, called `crypto.randomUUID()` directly, saved the trimmed text into a variable *before* the empty check, and set `completed` to plain `false`.

6. **Unreachable Code & Nested Component Bugs**
   * *Mistake:* Placed `console.log` after `return`, defined a nested `ListTodos` component inside `App`, forgot to `return` the mapped array, and checked `!todos` (which is always false for an empty array).
   * *How you solved it:* Moved logs above `return`, removed the nested component, and checked whether the array length equals zero.

7. **Conditional Rendering Inside JSX**
   * *Mistake:* Tried to write an `if / else` block directly inside JSX curly braces.
   * *How you solved it:* Used a ternary operator inside JSX (copy-pasted from AI this time—flagged to practice writing independently in Stage 2).

8. **Tailwind Flexbox Power Switch**
   * *Mistake:* Added `flex-col`, `items-center`, and `justify-center` without adding `flex`, so the browser ignored them.
   * *How you solved it:* Added `flex` and `min-h-screen` to activate flex centering.

---

## Stage 2: Mistake-to-Fix Log (`App.jsx`, `TodoForm.jsx`, `TodoItems.jsx`)

1. **Handler Naming, Input Mismatch & Plural vs. Singular (`onToggle`)**
   * *Mistake:* Mismatched `toggleComplete` vs. `onToggle`, expected an event `e` instead of `todoId`, and read `done`, `id`, and `title` off the plural `todos` array instead of the singular `todo` item.
   * *How you solved it:* Aligned the handler name to `onToggle`, passed `todo.id` into it, and switched to singular `todo` inside the list map.

2. **Missing `return` in `setTodos` & Immutable Array Updates**
   * *Mistake:* Left out `return` inside the `setTodos` curly-brace callback (turning `todos` into `undefined` and crashing `.length`), tried using `.find`, and wrapped mapped items in extra array brackets.
   * *How you solved it:* Named the callback parameter `prevTodos`, returned `prevTodos.map(...)`, spread `{ ...todo, done: !todo.done }` for the matching task, and returned non-matching tasks unchanged.

3. **Infinite Re-Render Loop & Wrong Button Event (`onDelete`)**
   * *Mistake:* Called `onDelete(todo.id)` directly during render instead of passing a function (triggering `Too many re-renders`), used `onSubmit` on a button instead of `onClick`, and used `===` in `.filter` (keeping only the clicked task).
   * *How you solved it:* Wrapped `onDelete(todo.id)` inside an arrow function on `onClick`, and flipped the filter condition to `todo.id !== todoId`.

4. **Tailwind `gap` Not Taking Effect**
   * *Mistake:* Added `gap` classes to the form and list item without making them flex or grid containers.
   * *How you solved it:* Added `flex` alongside `gap-x-4` and `gap-4` so spacing applied cleanly.

5. **Filter Tabs Mental Model & Derived Values (`visibleTodos`, `activeCount`)**
   * *Mistake:* Initially built static `<label>` scoreboards using manual `let` counters inside `.filter` (and hit the JS comma-separated `let` initialization quirk) instead of clickable view tabs.
   * *How you solved it:* Connected it to the Amazon filter mental model—added `filter` state (`"all"`, `"active"`, `"completed"`) controlled by 3 buttons, derived `lenActive`/`lenCompleted` directly with `.filter(...).length`, and derived `visibleTodos` without extra `useState` (using `!todo.done` for active and `return true` for all).

6. **React Props Destructuring & `key` Placement**
   * *Mistake:* Omitted curly braces around component parameters (causing `setInputText is not a function`), forgot to pass props from `App.jsx`, and placed `key` inside `TodoItems.jsx` instead of in `App.jsx`'s map.
   * *How you solved it:* Destructured `{ inputText, setInputText, onSubmitclick }` and `{ todo, onToggle, onDelete }`, passed all props down from `App.jsx`, and placed `key={todo.id}` on `<TodoItems />`.

---

## Stage 2.5: Frontend Tailwind Polish (Dec 5, 2026)

1. **Dynamic `className` Syntax & State Check (Filter Pills)**
   * *Mistake:* Used double quotes with `{{ ... }}` inside `className`, called `filter("all")` like a function instead of comparing state, added an extra `active:` label inside the ternary, and put `hover:bg-neutral-300` on the base button (turning the black active tab gray on hover).
   * *How you solved it:* Switched to JSX curly braces with template literals (`` `${...}` ``), compared `filter === "all"`, kept the ternary to clean quoted strings, and moved `hover:` into the inactive branch.

2. **Card Centering, Input & Submit Styling**
   * *What you built:* Centered the white card (`w-full max-w-md`) on the warm `#f4f1ea` canvas, styled the pill-shaped filter tabs, and built the `flex` input/submit row (`flex-1` input + `shrink-0` terracotta button).

3. **Copy-Paste Flag (`<ul>` & `TodoItems.jsx` Styling)**
   * *What happened:* Copy-pasted the Tailwind classes and trash SVG for the `<ul>` (`divide-y`) and `TodoItems` (`justify-between`, `line-through`, `accent-*`) from an outside chat instead of writing them from docs.
   * *Takeaway:* Keep styling questions inside zero-code mode or docs-only mode so you don't accidentally get handed full files (and ignore out-of-scope suggestions like `localStorage` or extra color-swatch state).

---

## Stage 3: Mistake-to-Fix Log (Backend Setup, MongoDB & `Todo` Model — Dec 6, 2026)

1. **Manual Node/Express Setup vs. Vite Scaffolding**
   * *Mistake:* Ran `npm install` before initializing `package.json`, expecting a Vite-style CLI generator for Express.
   * *How you solved it:* Initialized `package.json` manually, enabled ES Modules (`"type": "module"`), installed `express`, `mongoose`, `dotenv`, `cors`, and `nodemon`, and created `src/db/`, `src/models/`, `.env`, and `.gitignore`.

2. **Env Naming, CORS Origin & Atlas Database Creation**
   * *Mistake:* Mismatched `MONGODB_URI` vs. `MONGO_URI`, entered only the port (`5173`) and later a trailing slash (`http://localhost:5173/`) in `CORS_ORIGIN`, and started creating the database manually in MongoDB Atlas UI.
   * *How you solved it:* Matched env variable names, set `CORS_ORIGIN` to the exact origin URL without a trailing slash, added `DB_NAME = "Todo"` in `src/constants.js` (appended with `/` in `mongoose.connect`), and learned that MongoDB/Mongoose create the database and `todos` collection automatically on first write.

3. **ESM Default vs. Named Imports**
   * *Mistake:* Used curly braces (`{ connectDB }`, `{ app }`) in `src/index.js` when both modules used `export default`.
   * *How you solved it:* Switched to default imports without curly braces.

4. **Express JSON Middleware & `dotenv` ESM Load Order**
   * *Mistake:* Confused Express's built-in JSON parser with `cookie-parser`, couldn't find it in the Express "Using Middleware" guide (it lives in the 5x API Reference), and initially loaded `dotenv.config()` *after* ES module imports ran (leaving `CORS_ORIGIN` undefined during `app.js` evaluation).
   * *How you solved it:* Configured the dev script with `nodemon -r dotenv/config src/index.js` so `.env` loads before any module executes, and verified both MongoDB Atlas and Express port `8000` boot cleanly. *(Note: During the solo rewrite of `src/app.js`, `express.json()` was accidentally dropped—add it back before testing Stage 4 routes.)*

5. **Mongoose Schema Types & Model Export**
   * *Mistake:* Wrote lowercase `string`, used `Boolean` as a property key instead of `{ type: Boolean, default: false }`, and forgot to compile and export the model with `mongoose.model`.
   * *How you solved it:* Fixed the capitalized `String`/`Boolean` constructors, enabled `{ timestamps: true }`, exported `Todo`, and intentionally named the boolean `done` to match the React frontend (`todo.done`).

6. **From Reference Boilerplate to Solo Rewrite**
   * *What happened:* Initially referenced `chai-aur-backend` boilerplate for `app.js`, `index.js`, and `db/index.js`, then went back, rewrote all 5 backend files from scratch, and clarified how `dotenv` and `cors({ credentials: true })` work.

---

## Mentor Takeaway & Next Steps

* **What to remember:** Rewriting the backend boilerplate yourself turned "magic setup files" into a clear startup chain: `.env` loads → `connectDB()` connects to Atlas → `app.listen()` starts Express.
* **Before starting Stage 4 (CRUD API):**
  1. Add `express.json()` middleware back into `src/app.js` right below `cors` (otherwise `req.body` will be `undefined` on `POST`/`PATCH`). Optionally remove the now-redundant `dotenv.config()` lines from `src/index.js`.
  2. Update `CURRENT STAGE` in `AGENTS.md` to **Stage 4** (`COMPLETED STAGES: Stage 0, Stage 1, Stage 2, Stage 3`).
  3. Build the 4 CRUD routes under `/api/todos` (`GET /`, `POST /`, `PATCH /:id`, `DELETE /:id`) with `ObjectId` validation (`400` on invalid IDs instead of `500`), starting with **`POST`** and **`GET`**.
  4. **Stage 4 Gate:** Test all 4 endpoints in an API client (Bruno, Postman, or Thunder Client) and verify documents appear/update/delete in MongoDB before touching React.