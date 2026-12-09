# Full-Stack Todo — Learning & Mentor Log

## Progress Snapshot

* **Stage 0 (Hello World + Tailwind):** Completed
* **Stage 1 (Add & Render Tasks):** Completed
* **Stage 2 (Toggle, Delete, Filter & Split Components):** Completed
* **Stage 2.5 (Frontend Tailwind Polish):** Completed (Dec 5, 2026)
* **Stage 3 (Backend Setup, MongoDB & `Todo` Model):** Completed (Dec 6, 2026)
* **Stage 4 (CRUD API Controllers & Routes):** Completed (Dec 7, 2026)
* **Stage 5 (Connect Frontend to Backend):** Completed (Dec 8, 2026)
* **Stage 6 (Backend Auth — User Model, JWT Cookies & Ownership):** Completed (Dec 9, 2026 — Copy-Paste Pass; Revisit Needed)
* **Current Stage:** Stage 7 (Frontend Auth UI) — *pending Stage 6 401/403 API client test & `AGENTS.md` rule upgrade*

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
   * *How you solved it:* Configured the dev script with `nodemon -r dotenv/config src/index.js` so `.env` loads before any module executes, and verified both MongoDB Atlas and Express port `8000` boot cleanly.

5. **Mongoose Schema Types & Model Export**
   * *Mistake:* Wrote lowercase `string`, used `Boolean` as a property key instead of `{ type: Boolean, default: false }`, and forgot to compile and export the model with `mongoose.model`.
   * *How you solved it:* Fixed the capitalized `String`/`Boolean` constructors, enabled `{ timestamps: true }`, exported `Todo`, and intentionally named the boolean `done` to match the React frontend (`todo.done`).

6. **From Reference Boilerplate to Solo Rewrite**
   * *What happened:* Initially referenced `chai-aur-backend` boilerplate for `app.js`, `index.js`, and `db/index.js`, then went back, rewrote all 5 backend files from scratch, and clarified how `dotenv` and `cors({ credentials: true })` work.

---

## Stage 4: Mistake-to-Fix Log (CRUD API — `todo.controller.js`, `todo.routes.js`, `app.js` — Dec 7, 2026)

1. **`getTodos` Query, Unused `req` & Response Chaining**
   * *Mistake:* Passed bare `createdAt` into `Todo.find()`, sorted by `id` instead of `_id`, called `error.message()` like a function, and called `res.status(500)` without chaining `.json(...)`.
   * *How you solved it:* Called `Todo.find().sort({ _id: -1 })`, used `_` for the unused `req` parameter while preserving parameter position, and chained `res.status(...).json(...)` with `error.message`.

2. **`createTodo` Body Parsing, Validation & Status Codes**
   * *Mistake:* Treated `req.body` as a raw string instead of destructuring `title`, called `mongoose.create` instead of `Todo.create`, omitted the `typeof title !== "string"` check, and returned `400` in the `catch` block.
   * *How you solved it:* Destructured `{ title }` from `req.body || {}`, validated both string type and trimmed non-empty text (`400`), saved via `Todo.create`, and returned `201` on success / `500` in `catch`.

3. **`updateTodo` & `deleteTodo` Validation Bugs**
   * *Mistake:* Called `isValidObjectId` on `Todo` instead of `mongoose`, used an invalid `$title` MongoDB operator, passed the `deleteTodo` function instead of the deleted document, and returned `404` on delete success.
   * *How you solved it:* Checked `mongoose.isValidObjectId(req.params.id)` (`400`), built a validated `updates` object for `title` and `done` with `{ new: true, runValidators: true }`, and returned `200` with the updated/deleted document (`404` if not found).

4. **Express Router & Node ESM Import Rules**
   * *Mistake:* Omitted `.js` extensions on local imports in `app.js` and `todo.routes.js` (Node ESM requires them, unlike Vite), mismatched `getTodo` vs. `getTodos`, and forgot `/:id` on `router.patch`.
   * *How you solved it:* Added `.js` extensions, matched all 4 controller names, mapped `GET`/`POST` on `/` and `PATCH`/`DELETE` on `/:id` via `express.Router()`, and mounted `express.json()` *above* `/api/todos` in `src/app.js`.

5. **Workflow & Copy-Paste Flag**
   * *What happened:* Finished all Stage 4 code in ~85 minutes on the timer. Used ChatGPT as a syntax cross-reference and copied/coded along on the `updateTodo` validation block and `todo.routes.js`.

---

## Stage 5: Mistake-to-Fix Log (Connect Frontend to Backend — `vite.config.js`, `App.jsx`, `TodoItems.jsx` — Dec 8, 2026)

1. **MongoDB Atlas IP Whitelist Block**
   * *Mistake:* Hit `MongooseServerSelectionError` when restarting the backend because your public IP address rotated.
   * *How you solved it:* Updated Network Access in MongoDB Atlas so the cluster accepted connections again.

2. **Vite Proxy Syntax & Typo (`vite.config.js`)**
   * *Mistake:* Wrote `{"/api", "http://loclhost:8000"}` (missing key-value object syntax, missing `target`, and misspelled `localhost`).
   * *How you solved it:* Fixed the nested proxy object with `target: "http://localhost:8000"` and `changeOrigin: true` (and clarified how `changeOrigin` rewrites the outgoing `Host` header).

3. **MongoDB `_id` Sync (`App.jsx` & `TodoItems.jsx`)**
   * *What you built:* Updated every task identifier reference from local `id` to MongoDB's `_id` across `App.jsx` and `TodoItems.jsx`.

4. **`useEffect`, `async` Arrow Syntax & Cleanup Flag (`ignore`)**
   * *Mistake:* Wrote `async const fetchData () => {}` instead of `const fetchData = async () => {}`, defined `fetchTodos` inside `useEffect` without invoking it, and initially got tangled in the `ignore` cleanup flag pattern.
   * *How you solved it:* Learned why `useEffect`'s callback itself cannot be `async`, pressed on the `ignore` flag until the timeline clicked, then dropped it temporarily to keep the core `fetch` + `try/catch/finally` flow clean and readable.

5. **Wiring CRUD Handlers (`onSubmitclick`, `onToggle`, `onDelete`)**
   * *Mistake:* Forgot the `async` keyword and a closing `};` on `onSubmitclick` when converting it to `POST /api/todos`.
   * *How you solved it:* Fixed the syntax errors, added `credentials: "include"`, `res.ok` checks, and `isLoading`/`error` UI states ahead of `visibleTodos.length === 0`.

6. **Workflow & Copy-Paste Flag**
   * *What happened:* The jump from local React state to async full-stack `fetch` felt heavy, so you leaned on external AI for the 4 `fetch` blocks in `App.jsx`. Reviewed the unified 5-step fetch pattern afterward and chose to keep momentum into Stage 6 rather than rewriting from scratch.

---

## Stage 6: Mistake-to-Fix Log (Backend Auth & Ownership — Dec 9, 2026)

1. **Auth Setup & Middleware (`app.js`, `.env`)**
   * *What was added:* Installed `bcrypt`, `jsonwebtoken`, and `cookie-parser`, added `ACCESS_TOKEN_SECRET` and `ACCESS_TOKEN_EXPIRY` to `.env`, and registered `cookieParser()` in `src/app.js` below `express.json()`.

2. **User & Todo Models (`user.model.js`, `todo.model.js`)**
   * *Mistake:* Forgot to import `bcrypt` and `jwt` in `user.model.js`, omitted `_id` from the JWT payload, mismatched `userName` vs. `username`, and had to watch out for `done` vs. `completed` in `todo.model.js`.
   * *How it was resolved:* Added `pre("save")` password hashing guarded by `isModified("password")`, `isPasswordCorrect`, and `generateAccessToken`, and added `owner` (`Schema.Types.ObjectId` ref `"User"`) and `notes` to `todo.model.js`.

3. **JWT Guard (`auth.middleware.js`)**
   * *Mistake:* Copied `ApiError` from `chai-aur-backend` (undefined here), threw plain `Error` (producing `500` instead of `401`), used `_` instead of `res`, dropped the `User.findById` lookup, and lost `.js` on the local import.
   * *How it was resolved:* Fixed the ESM `.js` import, queried `User.findById(decodedToken?._id).select("-password")`, attached `req.user`, and returned `401` JSON directly.

4. **Auth Controller & Routes (`auth.controller.js`, `auth.routes.js`)**
   * *Mistake:* Carried over unused `refreshToken`/`asyncHandler`/`ApiResponse` boilerplate, had a trailing comma and extra `res.json()` argument in `loginUser`, used `secure: true` (blocks cookies on `http://localhost`), and hit a `middlewares` vs. `middleware` folder typo + undefined `authRouter` export in `auth.routes.js`.
   * *How it was resolved:* Simplified to `try/catch` with `registerUser`, `loginUser`, `logoutUser`, and `getCurrentUser`, mounted public `/register` & `/login` and protected `/logout` & `/me` under `/api/auth`.

5. **Ownership Lock-Down (`todo.routes.js`, `todo.controller.js`)**
   * *What was added:* Applied `router.use(verifyJWT)` to all `/api/todos` routes, scoped `getTodos` and `createTodo` to `req.user._id`, and added `403 Forbidden` owner checks in `updateTodo` and `deleteTodo`.

6. **Honest Workflow & Pattern Flag (Whole-Session Copy-Paste)**
   * *What happened:* From `auth.middleware.js` through the end of Stage 6, the code was blindly copy-pasted from `chai-aur-backend` and a temp AI chat without understanding the implementation line-by-line.
   * *Root trigger identified:* Dense dev jargon and unfamiliar library syntax in plain English (e.g., *"mount cookie-parser"*, *"pre-save hook"*, *"Schema.Types.ObjectId"*) with no syntax reference triggered the same "run away / copy-paste when it feels hard" reflex from past DSA sessions.
   * *Watch items before Stage 7:* Confirm `todo.model.js` still uses `done` (not `completed`), keep `loginUser` and `logoutUser` cookie options identical (`httpOnly`, `secure`, `sameSite`), and verify `req.body || {}` + lowercase email normalization in `auth.controller.js`.

---

## Mentor Takeaway & Next Steps

* **Core Stage 6 Mental Model (Hotel Flow):**
  * **Front Desk (`auth.controller.js`):** Checks password and hands out the HTTP-only `accessToken` cookie.
  * **Hallway Guard (`auth.middleware.js` / `verifyJWT`):** Reads the cookie, blocks missing/bad tokens with **`401`**, and clips `req.user` onto the request.
  * **Personal Locker (`todo.controller.js`):** Compares `todo.owner` against `req.user._id` and blocks logged-in intruders with **`403`**.
* **Before starting Stage 7 (Frontend Auth UI):**
  1. **Upgrade `AGENTS.md`:** Ban unexplained jargon (anchor new terms to existing repo code) and allow 3–5 line generic syntax examples using an unrelated domain (e.g., Books/Authors) so you never need to open a second chat just to see syntax.
  2. **Run the Stage 6 API Client Gate:** Test logged-out `401`, User A create, User B `403` on User A's task, and logout → `401`.
  3. **Take a breather if needed:** Don't force Stage 7 tonight if you're drained—protect your energy and come back fresh.