function renderMenuCards() {
  const container = document.getElementById("menu-cards");
  if (!container || typeof menuItems === "undefined") return;

  container.innerHTML = menuItems.map((item) => `
    <article class="col-12 md:col-6 lg:col-3">
      <div class="card h-100 shadow-sm">
        <img src="${item.image}" class="card-img-top" alt="${item.title}">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="small fw-semibold text-body-secondary">${item.category}</span>
            <span class="fw-bold">${item.price}</span>
          </div>
          <h3 class="h5 card-title">${item.title}</h3>
          <p class="card-text flex-grow-1">${item.description}</p>
          <div class="d-flex gap-2 mt-3">
            <a href="detail.html?id=${item.id}" class="btn btn-solid theme-primary btn-sm flex-grow-1">Details</a>
            <button type="button" class="btn btn-outline-secondary btn-sm save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const htmlEl = document.documentElement;
    const isDark = htmlEl.getAttribute("data-bs-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    htmlEl.setAttribute("data-bs-theme", nextTheme);
    toggleBtn.setAttribute("aria-pressed", String(!isDark));
    toggleBtn.textContent = isDark ? "Dark mode" : "Light mode";
  });
}

function initSavedCounter() {
  const badge = document.getElementById("saved-count");
  const saveButtons = document.querySelectorAll(".save-btn");
  let savedCount = 0;

  saveButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isSaved = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!isSaved));
      button.textContent = isSaved ? "Save" : "Saved";
      button.classList.toggle("btn-outline-secondary", isSaved);
      button.classList.toggle("btn-secondary", !isSaved);
      savedCount += isSaved ? -1 : 1;
      if (badge) {
        badge.textContent = `Saved: ${savedCount}`;
      }
    });
  });
}

function initOpenStatus() {
  const statusEl = document.getElementById("open-status");
  if (!statusEl) return;

  const currentHour = new Date().getHours();
  const isOpen = currentHour >= 11 && currentHour < 22;
  statusEl.textContent = isOpen
    ? "Open Now · Kitchen serving until 10:00 PM"
    : "Closed Now · Opens daily at 11:00 AM";
}
function initDetailPage() {
  const titleEl = document.getElementById("detail-title");
  if (!titleEl || typeof menuItems === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const itemId = Number(params.get("id")) || 1;
  const dish = menuItems.find((entry) => entry.id === itemId) || menuItems[0];

  const categoryEl = document.getElementById("detail-category");
  const leadEl = document.getElementById("detail-lead");
  const imageEl = document.getElementById("detail-image");
  const priceEl = document.getElementById("detail-price");
  const prepEl = document.getElementById("detail-prep");
  const spiceEl = document.getElementById("detail-spice");

  if (categoryEl) categoryEl.textContent = dish.category;
  titleEl.textContent = dish.title;
  if (leadEl) leadEl.textContent = dish.description;
  if (imageEl) {
    imageEl.src = dish.image;
    imageEl.alt = dish.title;
  }
  if (priceEl) priceEl.textContent = dish.price;
  if (prepEl) prepEl.textContent = dish.prepTime;
  if (spiceEl) spiceEl.textContent = dish.spiceLevel;
}

function initReadMoreToggle() {
  const btn = document.getElementById("read-more-btn");
  const extraSpan = document.getElementById("more-notes");
  if (!btn || !extraSpan) return;

  btn.addEventListener("click", () => {
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    extraSpan.hidden = isExpanded;
    btn.setAttribute("aria-expanded", String(!isExpanded));
    btn.textContent = isExpanded ? "Read more" : "Show less";
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const messageInput = document.getElementById("message-input");
  const counterEl = document.getElementById("char-counter");
  const feedbackEl = document.getElementById("form-feedback");

  if (messageInput && counterEl) {
    messageInput.addEventListener("input", () => {
      const length = messageInput.value.length;
      counterEl.textContent = `${length} / 300 characters`;
    });
  }

  if (form && feedbackEl) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      feedbackEl.textContent = "Thank you! Your inquiry has been received by Zhong Noodle House.";
      form.reset();
      if (counterEl) {
        counterEl.textContent = "0 / 300 characters";
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderMenuCards();
  initThemeToggle();
  initSavedCounter();
  initOpenStatus();
  initDetailPage();
  initReadMoreToggle();
  initContactForm();
});