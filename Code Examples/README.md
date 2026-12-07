# Code Examples – Watch-Only Reference Walkthrough

> **Duration:** 10 minutes, before the lab (laptops closed) · **Goal:** see the full pattern for a fault-tolerant `fetch()` before you build your own.

---

## Table of Contents

- [Files](#files)
- [What the Instructor Traces](#what-the-instructor-traces)
- [The Reference Pattern](#the-reference-pattern)
- [What to Notice](#what-to-notice)

---

## Files

| File | Purpose | Do you edit it? |
| --- | --- | --- |
| `index.html` | Watch-only harness page for the walkthrough | No |
| `api-reference.js` | Watch-only reference implementation (`async/await` + `response.ok`) | No |

## What the Instructor Traces

The instructor walks through `index.html` and `api-reference.js` to show two things:

- the explicit UI states: `LOADING`, `SUCCESS` and `ERROR`
- the mandatory `if (!response.ok)` guard

You only watch in this part. Keep your laptop closed and your questions ready.

## The Reference Pattern

`loadReferenceData(endpoint)` follows the same steps every time:

| Step | What happens |
| --- | --- |
| 1 | The status line shows `State: LOADING...` and the feed is cleared |
| 2 | `await fetch(endpoint)` sends the request with an `Accept: application/json` header |
| 3 | `if (!response.ok)` throws an `Error` that includes the HTTP status |
| 4 | `await response.json()` parses the body into the items |
| 5 | The status line shows `State: SUCCESS` with the item count, and each item is rendered as an `<article>` |
| 6 | If anything threw, `catch (error)` shows `State: ERROR` with the message |

## What to Notice

- The whole request sits inside one `try / catch`.
- A `404` does not reach `catch` by itself. Your `if (!response.ok)` guard throws it there.
- The UI always ends in a clear state, never stuck on `LOADING...`.
- You will rebuild this pattern yourself in [`Block 1/`](../Block%201/).
