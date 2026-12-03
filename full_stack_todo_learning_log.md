# Full-Stack Todo — Learning & Mentor Log

## Progress Snapshot
* **Stage 0 (Hello World + Tailwind):** Completed
* **Stage 1 (Add & Render Tasks):** Completed
* **Current Stage:** Ready for Stage 2 (Toggle, Delete & Filter Tasks)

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

## Mentor Takeaway & Next Steps
* **What to remember:** You solved 7 out of 8 of these problems completely on your own by debugging, reading the console, and checking docs. The only piece you leaned on AI for was the ternary syntax—and you will get plenty of reps with that in Stage 2.
* **Before starting Stage 2:**
  1. Update `CURRENT STAGE` in `AGENTS.md` to **Stage 2**.
  2. Take a short break or start Stage 2 in your next 60–90 minute session: adding `filter` state (`"all"`, `"active"`, `"completed"`), toggle/delete handlers, and derived `visibleTodos` / `activeCount`.