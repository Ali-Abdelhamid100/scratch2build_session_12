# Scratch2Build — Week 6 REST API Integration Lab

## What is this?

In the Session 12 offline **Build** workshop (90 minutes, pod seating), you connect a frontend to a live REST API and make it **fault-tolerant**. You practise `async/await`, `try/catch`, the explicit `if (!response.ok)` guard, and clear UI states for loading, success and error.

> **Week 6 (Milestone 2)** · Dynamic REST API Integration & Defensive `fetch()`

## Lab Rules

| Item | Detail |
| --- | --- |
| Session format | In-person offline "Build" workshop, 90 minutes, pod seating |
| Local server | VS Code **Live Server** (`http://127.0.0.1:5500`). Never open the page through `file://` |
| Submission | GitHub Pull Request targeting `main`, due **Thursday at 11:59 PM** |
| Mentoring | **100% hands-off**: instructors and Pod Leads never touch your keyboard. They guide you with diagnostic questions only |
| Branching | Never push directly to `main`. Commit on your feature branch and open a Pull Request |

## Repository Structure

```text
.
├── README.md
├── .gitignore
├── Code Examples/
│   ├── README.md
│   ├── index.html
│   └── api-reference.js
├── Block 1/
│   ├── README.md
│   ├── index.html
│   ├── styles.css
│   ├── starter.js
│   └── portal-api.js
└── Block 2/
    ├── README.md
    ├── index.html
    ├── styles.css
    ├── extension-ui.js
    └── capstone-api-service.js
```

| Folder | What is inside | Do you edit it? |
| --- | --- | --- |
| [`Code Examples/`](Code%20Examples/) | Watch-only reference walkthrough (`async/await` + `response.ok`) | No, watch only |
| [`Block 1/`](Block%201/) | FCAI Portal feed that fetches and renders REST API records | Yes, `portal-api.js` |
| [`Block 2/`](Block%202/) | Track A: loading spinner and error toast. Track B: capstone API service | Yes, `extension-ui.js` and `capstone-api-service.js` |

## Session Parts

| Part | Duration | Where |
| --- | --- | --- |
| Pre-lab reference walkthrough (laptops closed) | 10 min | [`Code Examples/`](Code%20Examples/) |
| Block 1: core hands-on lab | 35 min | [`Block 1/`](Block%201/) |
| Block 2: extension challenge and capstone sync | 25 min | [`Block 2/`](Block%202/) |

## Before You Start

You need Git, VS Code with the **Live Server** extension, and Google Chrome.

Set up Chrome DevTools (`F12`) once:

1. Open the **Network** tab.
2. Turn on the **Fetch/XHR** filter.
3. Check **Disable cache**.

You will use it to read live status codes (`200`, `404`) and JSON payloads.

## How to submit your work

### 1. Fork the repository

Click the **Fork** button on GitHub to create your own copy of this repository.

### 2. Clone your fork

```bash
git clone <YOUR_FORK_URL>
cd scratch2build_session_12
code .
```

Replace `<YOUR_FORK_URL>` with the URL of your own fork.

### 3. Create your branch

Do this **before** writing any code.

```bash
git checkout main
git pull origin main
git checkout -b feature/yourname-api-portal
```

Replace `yourname` with your own name, using lowercase letters and hyphens if needed.

### 4. Launch Live Server

Right-click the `index.html` of the block you are working on and choose **Open with Live Server**. This makes `fetch()` run over HTTP instead of `file://`.

### 5. Complete the blocks

Follow the README inside [`Block 1/`](Block%201/), then the one inside [`Block 2/`](Block%202/).

### 6. Commit and push your changes

```bash
git status
git add "Block 1/portal-api.js"
git commit -m "feat(block-1): implement defensive REST fetch and card rendering"
git push -u origin feature/yourname-api-portal
```

### 7. Open a Pull Request

Open a Pull Request from your fork's `feature/yourname-api-portal` branch to the original repository's `main` branch. Open it once your Block 1 work is pushed. Block 2 work goes on the same branch.

## Definition of Done

| Deliverable | Where | Deadline |
| --- | --- | --- |
| Block 1 Pull Request | `Block 1/portal-api.js` in this repository, targeting `main` | Thursday, 11:59 PM |
| Block 2 Track A | `Block 2/extension-ui.js` and `Block 2/index.html` | Thursday, 11:59 PM |
| Block 2 Track B | `capstone-api-service.js` committed to `squad-[name]-capstone` through a Pull Request | Thursday, 11:59 PM |

## Getting help

Read the exact Console error first, then check the **Network** tab for the status code. Ask your Pod Lead after that. Mentors guide you with questions, but they never type on your machine.
