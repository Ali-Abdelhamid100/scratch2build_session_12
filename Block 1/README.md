# Block 1 – Dynamic REST Fetch for the FCAI Portal

> **Duration:** 35 minutes · **Goal:** connect the FCAI Portal frontend (Announcements & Events Feed) to a live REST API, and render its records with `async/await`, `try/catch` and explicit HTTP status validation.

---

## Table of Contents

- [What You Will Learn](#what-you-will-learn)
- [Files](#files)
- [Before You Start](#before-you-start)
- [Steps](#steps)
- [Expected Result](#expected-result)
- [Done Checklist](#done-checklist)
- [Common Errors](#common-errors)
- [Getting Help](#getting-help)

---

## What You Will Learn

- Sending a request with `fetch()` and reading the response with `await`
- Throwing on HTTP errors with `if (!response.ok)` so a `404` jumps to `catch`
- Rendering API records as `<article class="card">` elements
- Showing a loading state, an item count and an error state in the status bar

## Files

| File | Purpose | Do you edit it? |
| --- | --- | --- |
| `index.html` | Block 1 portal UI (Announcements & Events Feed). It already loads `portal-api.js` | No |
| `styles.css` | Block 1 styling | No |
| `starter.js` | Starter template with TODOs | No |
| `portal-api.js` | Your working file (dynamic REST fetch) | **Yes** |

## Before You Start

- Fork and clone the repository, then create your branch (see the main [README](../README.md#how-to-submit-your-work)).
- Confirm your branch: `git branch --show-current` should print `feature/yourname-api-portal`.
- Open `Block 1/index.html` with **Open with Live Server**, never by double-click.
- In Chrome DevTools, open **Network**, turn on **Fetch/XHR** and **Disable cache**.

## Steps

### 1. Initialize your working file

Copy everything from `starter.js` into `portal-api.js`. The page already links `portal-api.js`.

**Check:** `portal-api.js` is no longer empty and still contains the TODOs.

### 2. Implement `fetchPortalFeed(url)`

Inside `portal-api.js`, make the function do the following, in this order:

1. Set `statusEl.textContent` to a loading state and clear `cardsContainer.innerHTML` **before** calling `fetch(url)`.
2. Validate the status right after the response arrives:

   ```text
   if (!response.ok) → throw new Error(`HTTP Error ${response.status}`)
   ```

   This is what sends `404` responses straight to `catch`.
3. `await response.json()`.
4. Render responsive `<article class="card">` items that show each record's `id`, `title` and `body`.
5. Update the status bar with the number of loaded items.

**Check:** the whole request is inside `try / catch`, and the error message reaches the status bar.

### 3. Wire the buttons

| Button | Calls `fetchPortalFeed` with |
| --- | --- |
| `#btn-refresh` | `API_URL` = `https://jsonplaceholder.typicode.com/posts?_limit=6` |
| `#btn-test-404` | `BROKEN_URL` |

**Check:** clicking each button triggers a request you can see in **Network → Fetch/XHR**.

### 4. Verify in Chrome DevTools

- Click `#btn-refresh` and confirm the cards render and the request shows `200`.
- Click `#btn-test-404` and confirm the error is handled and the request shows `404`.

### 5. Commit, push and open your Pull Request

```bash
git status
git add "Block 1/portal-api.js"
git commit -m "feat(block-1): implement defensive REST fetch and card rendering"
git push -u origin feature/yourname-api-portal
```

**Check:** `git status` lists only `portal-api.js`. Open a Pull Request targeting `main`.

## Expected Result

| Action | Network tab | Page |
| --- | --- | --- |
| Click `#btn-refresh` | `200` | 6 cards with `id`, `title` and `body`, and the status bar shows the item count |
| Click `#btn-test-404` | `404` | No cards, and the status bar shows the error |

## Done Checklist

- [ ] The page runs through Live Server on `http://127.0.0.1:5500`
- [ ] `#btn-refresh` renders the cards and the status bar shows the count
- [ ] `#btn-test-404` shows the error state with no uncaught errors in the Console
- [ ] `if (!response.ok)` is in your code
- [ ] You committed on `feature/yourname-api-portal` and opened a Pull Request to `main`

## Common Errors

| Symptom | Where to look |
| --- | --- |
| The request fails or the page looks broken | Is the URL `http://127.0.0.1:5500/...`? A `file://` URL will not work |
| `portal-api.js` does nothing | Did you copy `starter.js` into it? |
| The status stays on loading forever | Is there a missing `await`, or an error thrown outside the `try`? |
| The `404` button shows cards or no error | Where is your `if (!response.ok)` check, and is it before `response.json()`? |
| The cards show `undefined` | Did you `await response.json()`? Which property names does each record have? |

## Getting Help

Read the exact Console error, check the status code in **Network**, then ask your Pod Lead. Mentors guide you with questions and never type on your machine.
