// reference/api-reference.js (Watch-Only Pre-Session Reference Pattern)
const statusEl = document.getElementById("status-banner");
const feedEl = document.getElementById("feed-container");
const btnValid = document.getElementById("btn-load-valid");
const btn404 = document.getElementById("btn-load-404");

function renderItems(items) {
  feedEl.innerHTML = items
    .map(
      (item) => `
      <article class="event-card item">
        <div class="card-head">
          <span class="badge" data-category="tech">Post #${item.id}</span>
        </div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-desc">${item.body}</p>
      </article>
    `,
    )
    .join("");
}

async function loadReferenceData(endpoint) {
  statusEl.textContent = "State: LOADING...";
  feedEl.innerHTML = "";

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} Endpoint unreachable`);
    }

    const items = await response.json();
    statusEl.textContent = `State: SUCCESS (${items.length} items)`;
    renderItems(items);
  } catch (error) {
    statusEl.textContent = `State: ERROR (${error.message})`;
  }
}

btnValid.addEventListener("click", () => {
  loadReferenceData(btnValid.dataset.url);
});

btn404.addEventListener("click", () => {
  loadReferenceData(btn404.dataset.url);
});
