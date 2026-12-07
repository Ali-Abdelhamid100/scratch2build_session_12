# Block 2 – Extension Challenge & Capstone Sync

> **Duration:** 25 minutes · **Goal:** make your requests feel professional with a loading spinner and a non-blocking error toast, and prepare the shared API service for your squad capstone.

---

## Table of Contents

- [What You Will Learn](#what-you-will-learn)
- [Files](#files)
- [Before You Start](#before-you-start)
- [Track A – Resilient UX](#track-a--resilient-ux)
- [Track B – Capstone Service Layer](#track-b--capstone-service-layer)
- [Done Checklist](#done-checklist)
- [Common Errors](#common-errors)
- [Getting Help](#getting-help)

---

## What You Will Learn

- Showing and hiding a loading spinner around a request
- Guaranteeing cleanup with `finally`
- Showing a non-blocking, auto-dismissing error toast
- Centralizing every request in one reusable `apiRequest()` wrapper

## Files

| File | Purpose | Do you edit it? |
| --- | --- | --- |
| `index.html` | Block 2 extension harness (spinner and error toast UI) | Track A |
| `styles.css` | Styling with the spinner and toast rules | No |
| `extension-ui.js` | **Track A:** loading spinner and non-blocking error toast | **Yes** |
| `capstone-api-service.js` | **Track B:** squad capstone modular API service blueprint | **Yes** |

## Before You Start

- Open your **Block 1 Pull Request** first. Block 2 starts after it.
- Stay on the same branch: `feature/yourname-api-portal`.
- Open `Block 2/index.html` with **Open with Live Server**.

---

## Track A – Resilient UX

**Target files:** `Block 2/extension-ui.js` with `Block 2/index.html`

### Requirements

1. Make `#spinner-overlay` **visible** before the `fetch()` call.
2. Guarantee the spinner is hidden afterwards, on success **and** on failure:

   ```text
   finally { setSpinner(false); }
   ```
3. When a request fails, show a **non-blocking error toast** (`#error-toast`) that dismisses itself after **4 seconds**.

### Test it in Chrome DevTools

In **Network**, test with the **Slow 3G** and **Offline** presets.

| Preset | What you should see |
| --- | --- |
| Slow 3G | The spinner stays visible while the request is pending, then disappears |
| Offline | The request fails, the spinner disappears, and the toast appears for 4 seconds |

---

## Track B – Capstone Service Layer

**Target file:** `Block 2/capstone-api-service.js`, then `squad-[name]-capstone`

### Requirements

Configure the centralized `apiRequest(endpoint, options)` wrapper with:

- default **JSON headers**
- the `response.ok` guard
- a **`204 No Content`** check

It must match your Backend Lead's `docs/api-contract.md`.

### Deliver it

Commit the finished file to your squad repository through a **Pull Request**.

> A `204` response has no body. Decide what your wrapper returns in that case, instead of trying to parse JSON.

---

## Done Checklist

- [ ] Block 1 Pull Request is open
- [ ] **Track A:** the spinner shows before `fetch()` and hides inside `finally`
- [ ] **Track A:** the error toast is non-blocking and dismisses itself after 4 seconds
- [ ] **Track A:** tested with **Slow 3G** and **Offline** in DevTools
- [ ] **Track B:** `apiRequest(endpoint, options)` has JSON headers, the `response.ok` guard and the `204` check
- [ ] **Track B:** the file is committed to `squad-[name]-capstone` through a Pull Request

## Common Errors

| Symptom | Where to look |
| --- | --- |
| The spinner never disappears after an error | Is `setSpinner(false)` inside `finally`, not just inside `try`? |
| The toast stays on screen | Is there a 4-second timer that hides it? |
| The toast blocks the page | Is it an overlay that covers the content, or a small message in a corner? |
| `apiRequest()` crashes on a successful delete | What does a `204` response contain? |
| Your wrapper does not match the squad docs | Compare it with `docs/api-contract.md` from your Backend Lead |

## Getting Help

Read the exact Console error, check the status code in **Network**, then ask your Pod Lead. Mentors guide you with questions and never type on your machine.
