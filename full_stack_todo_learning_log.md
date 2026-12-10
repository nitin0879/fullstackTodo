# Full-Stack Todo — Learning & Mentor Log

## Progress Snapshot

- **Stage 0 (Hello World + Tailwind):** Completed
- **Stage 1 (Add & Render Tasks):** Completed
- **Stage 2 (Toggle, Delete, Filter & Split Components):** Completed
- **Stage 2.5 (Frontend Tailwind Polish):** Completed (Dec 5, 2026)
- **Stage 3 (Backend Setup, MongoDB & `Todo` Model):** Completed (Dec 6, 2026)
- **Stage 4 (CRUD API Controllers & Routes):** Completed (Dec 7, 2026)
- **Stage 5 (Connect Frontend to Backend):** Completed (Dec 8, 2026)
- **Stage 6 (Backend Auth — User Model, JWT Cookies & Ownership):** Completed (Dec 9, 2026 — Copy-Paste Pass; Revisit Needed)
- **Stage 7 (Frontend Auth UI, Routing & Todo Detail/Notes):** Completed (Dec 10, 2026 — Assisted Pass; End-to-End Verified)
- **Current Status:** Core `fullstackTodo` App Complete — Ready for clean commit, optional deploy/`README.md`, and transition to C Shell + parallel code-tracing.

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

---

## Stage 3: Mistake-to-Fix Log (Backend Setup, MongoDB & `Todo` Model — Dec 6, 2026)

1. **Manual Node/Express Setup vs. Vite Scaffolding**
   - _Mistake:_ Ran `npm install` before initializing `package.json`, expecting a Vite-style CLI generator for Express.
   - _How you solved it:_ Initialized `package.json` manually, enabled ES Modules (`"type": "module"`), installed `express`, `mongoose`, `dotenv`, `cors`, and `nodemon`, and created `src/db/`, `src/models/`, `.env`, and `.gitignore`.

2. **Env Naming, CORS Origin & Atlas Database Creation**
   - _Mistake:_ Mismatched `MONGODB_URI` vs. `MONGO_URI`, entered only the port (`5173`) and later a trailing slash (`http://localhost:5173/`) in `CORS_ORIGIN`, and started creating the database manually in MongoDB Atlas UI.
   - _How you solved it:_ Matched env variable names, set `CORS_ORIGIN` to the exact origin URL without a trailing slash, added `DB_NAME = "Todo"` in `src/constants.js`, and learned that MongoDB/Mongoose create the database and `todos` collection automatically on first write.

3. **ESM Default vs. Named Imports**
   - _Mistake:_ Used curly braces (`{ connectDB }`, `{ app }`) in `src/index.js` when both modules used `export default`.
   - _How you solved it:_ Switched to default imports without curly braces.

4. **Express JSON Middleware & `dotenv` ESM Load Order**
   - _Mistake:_ Confused Express's built-in JSON parser with `cookie-parser`, and initially loaded `dotenv.config()` _after_ ES module imports ran (leaving `CORS_ORIGIN` undefined during `app.js` evaluation).
   - _How you solved it:_ Configured the dev script with `nodemon -r dotenv/config src/index.js` so `.env` loads before any module executes, and verified both MongoDB Atlas and Express port `8000` boot cleanly.

5. **Mongoose Schema Types & Model Export**
   - _Mistake:_ Wrote lowercase `string`, used `Boolean` as a property key instead of `{ type: Boolean, default: false }`, and forgot to compile and export the model with `mongoose.model`.
   - _How you solved it:_ Fixed the capitalized `String`/`Boolean` constructors, enabled `{ timestamps: true }`, exported `Todo`, and intentionally named the boolean `done` to match the React frontend (`todo.done`).

6. **From Reference Boilerplate to Solo Rewrite**
   - _What happened:_ Initially referenced `chai-aur-backend` boilerplate for `app.js`, `index.js`, and `db/index.js`, then went back, rewrote all 5 backend files from scratch, and locked in the backend startup sequence.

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
   - _Mistake:_ Omitted `.js` extensions on local imports in `app.js` and `todo.routes.js`, mismatched `getTodo` vs. `getTodos`, and forgot `/:id` on `router.patch`.
   - _How you solved it:_ Added `.js` extensions, matched all 4 controller names, mapped `GET`/`POST` on `/` and `PATCH`/`DELETE` on `/:id` via `express.Router()`, and mounted `express.json()` _above_ `/api/todos` in `src/app.js`.

5. **Workflow & Copy-Paste Flag**
   - _What happened:_ Finished all Stage 4 code in ~85 minutes on the timer. Used ChatGPT as a syntax cross-reference and copied/coded along on the `updateTodo` validation block and `todo.routes.js`.

---

## Stage 5: Mistake-to-Fix Log (Connect Frontend to Backend — `vite.config.js`, `App.jsx`, `TodoItems.jsx` — Dec 8, 2026)

1. **MongoDB Atlas IP Whitelist Block**
   - _Mistake:_ Hit `MongooseServerSelectionError` when restarting the backend because your public IP address rotated.
   - _How you solved it:_ Updated Network Access in MongoDB Atlas so the cluster accepted connections again.

2. **Vite Proxy Syntax & Typo (`vite.config.js`)**
   - _Mistake:_ Wrote `{"/api", "http://loclhost:8000"}` (missing key-value object syntax, missing `target`, and misspelled `localhost`).
   - _How you solved it:_ Fixed the nested proxy object with `target: "http://localhost:8000"` and `changeOrigin: true` (and clarified how `changeOrigin` rewrites the outgoing `Host` header).

3. **MongoDB `_id` Sync (`App.jsx` & `TodoItems.jsx`)**
   - _What you built:_ Updated every task identifier reference from local `id` to MongoDB's `_id` across `App.jsx` and `TodoItems.jsx`.

4. **`useEffect`, `async` Arrow Syntax & Cleanup Flag (`ignore`)**
   - _Mistake:_ Wrote `async const fetchData () => {}` instead of `const fetchData = async () => {}`, defined `fetchTodos` inside `useEffect` without invoking it, and initially got tangled in the `ignore` cleanup flag pattern.
   - _How you solved it:_ Learned why `useEffect`'s callback itself cannot be `async`, pressed on the `ignore` flag until the timeline clicked, then kept the core `fetch` + `try/catch/finally` flow clean and readable.

5. **Wiring CRUD Handlers (`onSubmitclick`, `onToggle`, `onDelete`)**
   - _Mistake:_ Forgot the `async` keyword and a closing `};` on `onSubmitclick` when converting it to `POST /api/todos`.
   - _How you solved it:_ Fixed the syntax errors, added `credentials: "include"`, `res.ok` checks, and `isLoading`/`error` UI states ahead of `visibleTodos.length === 0`.

6. **Workflow & Copy-Paste Flag**
   - _What happened:_ Leaned on external AI for the 4 `fetch` blocks in `App.jsx`. Reviewed the unified 5-step fetch pattern afterward and kept momentum into Stage 6.

---

## Stage 6: Mistake-to-Fix Log (Backend Auth & Ownership — Dec 9, 2026)

1. **Auth Setup & Middleware (`app.js`, `.env`)**
   - _What was added:_ Installed `bcrypt`, `jsonwebtoken`, and `cookie-parser`, added `ACCESS_TOKEN_SECRET` and `ACCESS_TOKEN_EXPIRY` to `.env`, and registered `cookieParser()` in `src/app.js` below `express.json()`.

2. **User & Todo Models (`user.model.js`, `todo.model.js`)**
   - _Mistake:_ Forgot to import `bcrypt` and `jwt` in `user.model.js`, omitted `_id` from the JWT payload, mismatched `userName` vs. `username`, and watched out for `done` vs. `completed` in `todo.model.js`.
   - _How it was resolved:_ Added `pre("save")` password hashing guarded by `isModified("password")`, `isPasswordCorrect`, and `generateAccessToken`, and added `owner` (`Schema.Types.ObjectId` ref `"User"`) and `notes` to `todo.model.js`.

3. **JWT Guard (`auth.middleware.js`)**
   - _Mistake:_ Copied `ApiError` from `chai-aur-backend` (undefined here), threw plain `Error` (producing `500` instead of `401`), used `_` instead of `res`, dropped the `User.findById` lookup, and lost `.js` on the local import.
   - _How it was resolved:_ Fixed the ESM `.js` import, queried `User.findById(decodedToken?._id).select("-password")`, attached `req.user`, and returned `401` JSON directly.

4. **Auth Controller & Routes (`auth.controller.js`, `auth.routes.js`)**
   - _Mistake:_ Carried over unused `refreshToken`/`asyncHandler`/`ApiResponse` boilerplate, had a trailing comma and extra `res.json()` argument in `loginUser`, used `secure: true` (blocks cookies on `http://localhost`), and hit a `middlewares` vs. `middleware` folder typo + undefined `authRouter` export in `auth.routes.js`.
   - _How it was resolved:_ Simplified to `try/catch` with `registerUser`, `loginUser`, `logoutUser`, and `getCurrentUser`, mounted public `/register` & `/login` and protected `/logout` & `/me` under `/api/auth`.

5. **Ownership Lock-Down (`todo.routes.js`, `todo.controller.js`)**
   - _What was added:_ Applied `router.use(verifyJWT)` to all `/api/todos` routes, scoped `getTodos` and `createTodo` to `req.user._id`, and added `403 Forbidden` owner checks in `updateTodo` and `deleteTodo`.

6. **Honest Workflow & Pattern Flag (Whole-Session Copy-Paste)**
   - _What happened:_ From `auth.middleware.js` through the end of Stage 6, the code was blindly copy-pasted from `chai-aur-backend` and a temp AI chat due to dense jargon and unfamiliar library syntax.

---

## Stage 7: Mistake-to-Fix Log (Frontend Auth UI, Routing & Todo Detail — Dec 10, 2026)

1. **Router & Auth Plumbing (`main.jsx`, `AuthContext.jsx`, `ProtectedRoute.jsx`, `AppLayout.jsx`, `TodosPage.jsx`, `App.jsx`)**
   - _Mistake:_ Used `BrowserRouter` in `main.jsx` without a named import (`{ BrowserRouter }`), wondered whether Stage 7 belonged inside `main.jsx`, and hit a `/ ↔ /login` redirect loop before `/login` was added to `App.jsx`.
   - _How it was resolved:_ Installed `react-router-dom`, wrapped `<App />` in `<BrowserRouter>` and `<AuthProvider>` in `main.jsx`, created `src/contexts/AuthContext.jsx` (calling `GET /api/auth/me` on mount + `logout`), built `ProtectedRoute` and `AppLayout`, migrated the todo list into `src/pages/TodosPage.jsx`, and turned `App.jsx` into the `<Routes>` map.

2. **Auth Pages & Detail View (`LoginPage.jsx`, `RegisterPage.jsx`, `TodoDetailPage.jsx`, `TodoItems.jsx`)**
   - _Mistake:_ Checked `data.message` instead of `data.error` for backend errors, omitted the already-logged-in redirect guard on `/login` and `/register`, and needed `<Link to={`/todos/${todo.\_id}`}>` placed _outside_ `<label>` in `TodoItems.jsx` so clicking a title navigates instead of toggling the checkbox.
   - _How it was resolved:_ Wired `LoginPage` (`POST /api/auth/login` → `setUser` → `/`) and `RegisterPage` (`POST /api/auth/register` → `/login`, since `registerUser` does not set the cookie), added `data.error ?? data.message` and logged-in redirects, and built `TodoDetailPage` with `useParams()` to view and save `notes` via `PATCH /api/todos/:id`.

3. **Missing Single-Todo Endpoint (`todo.controller.js`, `todo.routes.js`)**
   - _Mistake:_ `TodoDetailPage` fetched `GET /api/todos/:id`, which did not exist yet on the backend (returning `404`), and the initial snippet checked `todo.user` instead of `todo.owner`.
   - _How it was resolved:_ Added `getTodoById` (with `isValidObjectId`, `404`, and `403` `todo.owner` check) and wired `router.get("/:id", getTodoById)`.

4. **End-to-End Verification & Honest Workflow Flag**
   - _What happened:_ Most of Stage 7's page code and flow summaries were generated via the temp chat, while you caught the integration mismatches and verified the full browser flow end-to-end: logged-out `/` → `/login`, register → login → username in header → CRUD → `/todos/:id` notes persistence on refresh → logout → User 2 isolation.

everything is copy-paste in stage 7
