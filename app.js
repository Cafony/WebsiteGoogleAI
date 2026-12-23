function loadCommonLayout() {
  const menuContainer = document.getElementById("zone-menu");
  if (menuContainer && !menuContainer.innerHTML.trim() && typeof window.renderTopMenu === "function") {
    window.renderTopMenu();
  }

  const footerContainer = document.getElementById("zone-footer");
  if (footerContainer) {
    footerContainer.innerHTML = `
      <div class="container text-center">
        <p class="mb-1 fw-semibold">Música &amp; Aulas Online</p>
        <p class="mb-0 small text-secondary">&copy; ${new Date().getFullYear()} Todos os direitos reservados.</p>
      </div>`;
  }
  updateCartBadge();
}

const CART_KEY = "music_site_cart";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(name, category, price) {
  const cart = getCart();
  const numericPrice = parseFloat(String(price).replace(/[^\d.,]/g, "").replace(",", ".")) || 0;
  const existing = cart.find((item) => item.name === name && item.category === category);
  if (existing) existing.qty += 1;
  else cart.push({ name, category, price: numericPrice, qty: 1 });
  saveCart(cart);
  showToast(`"${name}" adicionado ao carrinho!`);
}

window.addToCart = addToCart;

function updateCartBadge() {
  if (typeof window.updateMenuCartBadge === "function") {
    window.updateMenuCartBadge();
    return;
  }
  const badge = document.getElementById("cart-badge");
  if (badge) badge.textContent = getCart().reduce((sum, item) => sum + item.qty, 0);
}

function showToast(message) {
  let box = document.getElementById("toast-container");
  if (!box) {
    box = document.createElement("div");
    box.id = "toast-container";
    box.className = "toast-container position-fixed bottom-0 end-0 p-3";
    box.style.zIndex = "1100";
    document.body.appendChild(box);
  }
  const el = document.createElement("div");
  el.className = "toast align-items-center text-bg-dark border-warning";
  el.innerHTML = `<div class="d-flex"><div class="toast-body"><i class="bi bi-check-circle-fill text-warning me-2"></i>${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;
  box.appendChild(el);
  new bootstrap.Toast(el, { delay: 2500 }).show();
  el.addEventListener("hidden.bs.toast", () => el.remove());
}

async function initSearchPage() {
  const container = document.getElementById("search-results-container");
  const form = document.getElementById("page-search-form");
  const input = document.getElementById("page-search-input");
  const filters = document.getElementById("search-type-filters");
  const titleEl = document.getElementById("search-title");
  const subtitleEl = document.getElementById("search-subtitle");
  if (!container || !form || !input || !filters) return;

  let activeType = "Todos";
  let currentQuery = new URLSearchParams(window.location.search).get("q") || "";
  input.value = currentQuery;

  async function runSearch() {
    const trimmed = currentQuery.trim();
    if (!trimmed) {
      if (titleEl) titleEl.textContent = "Pesquisar no Site";
      if (subtitleEl) subtitleEl.textContent = "Escreva uma palavra-chave para pesquisar em aulas, vídeos, produtos e páginas.";
      const allItems = typeof window.loadSearchCatalog === "function" ? await window.loadSearchCatalog() : [];
      renderResults(allItems, false);
      return;
    }

    const matches = typeof window.siteSearch === "function" ? await window.siteSearch(trimmed) : [];
    if (titleEl) titleEl.textContent = `Resultados para "${trimmed}"`;
    if (subtitleEl) subtitleEl.textContent = `${matches.length} resultado${matches.length === 1 ? "" : "s"} encontrado${matches.length === 1 ? "" : "s"} em todo o site.`;
    renderResults(matches, true);
  }

  function renderResults(items, hasQuery) {
    const filtered = activeType === "Todos" ? items : items.filter((item) => item.type === activeType);

    if (!filtered.length) {
      container.innerHTML = `<div class="col-12 text-center text-muted py-5">
        ${hasQuery ? "Nenhum conteúdo encontrado para esta pesquisa." : "Sem conteúdos disponíveis."}
      </div>`;
      return;
    }

    container.innerHTML = filtered.map((item) => {
      const canBuy = typeof item.price === "number";
      return `
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm border-0">
            <div class="card-body d-flex flex-column justify-content-between">
              <div>
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge bg-dark text-warning">${item.type}</span>
                  <small class="text-muted">${item.category}</small>
                </div>
                <h5 class="card-title fw-bold mb-2">${item.title}</h5>
                <p class="card-text small text-muted mb-3">${item.description}</p>
              </div>
              <div class="pt-3 border-top d-flex justify-content-between align-items-center gap-2">
                <a href="${item.url}" class="btn btn-outline-dark btn-sm">Abrir</a>
                ${canBuy ? `
                  <div class="d-flex align-items-center gap-2">
                    <span class="fw-bold small">${item.price.toFixed(2)} &euro;</span>
                    <button type="button" class="btn btn-dark btn-sm add-to-cart-btn" data-name="${item.title}" data-category="${item.category}" data-price="${item.price}">
                      <i class="bi bi-cart-plus me-1"></i> Comprar
                    </button>
                  </div>` : ""}
              </div>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    currentQuery = input.value;
    const navInput = document.getElementById("site-search-input");
    if (navInput) navInput.value = currentQuery;
    const nextUrl = currentQuery.trim() ? `search.html?q=${encodeURIComponent(currentQuery.trim())}` : "search.html";
    window.history.replaceState({}, "", nextUrl);
    runSearch();
  });

  filters.querySelectorAll("button[data-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeType = btn.dataset.type || "Todos";
      runSearch();
    });
  });

  runSearch();
}

function initMessagePage() {
  const form = document.getElementById("contact-form");
  if (!form || typeof emailjs === "undefined" || typeof EMAIL_CONFIG === "undefined") return;
  emailjs.init({ publicKey: EMAIL_CONFIG.publicKey });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const statusBox = document.getElementById("contact-status");
    const btn = document.getElementById("contact-submit-btn");
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner-border spinner-border-sm me-1"></span> A enviar...`;

    try {
      await emailjs.send(EMAIL_CONFIG.serviceId, EMAIL_CONFIG.contactTemplateId, {
        nome: form.nome.value,
        telefone: form.telefone.value,
        morada: form.morada.value,
        localidade: form.localidade.value,
        codigo_postal: form.codigo_postal.value,
        email: form.email.value,
        mensagem: form.mensagem.value
      });
      statusBox.innerHTML = `<div class="alert alert-success">Mensagem enviada com sucesso!</div>`;
      form.reset();
    } catch {
      statusBox.innerHTML = `<div class="alert alert-danger">Erro ao enviar a mensagem. Tente novamente.</div>`;
    } finally {
      btn.disabled = false;
      btn.innerHTML = `<i class="bi bi-send me-1"></i> Enviar Mensagem`;
    }
  });
}

function initCartPage() {
  const listEl = document.getElementById("cart-items-list");
  const totalEl = document.getElementById("cart-total");
  const prodField = document.getElementById("order-produtos");
  const clearBtn = document.getElementById("clear-cart-btn");
  const form = document.getElementById("order-form");
  if (!listEl || !form) return;

  function renderCart() {
    const cart = getCart();
    if (!cart.length) {
      listEl.innerHTML = `<p class="text-muted text-center my-3">O carrinho está vazio.</p>`;
      totalEl.innerHTML = `0.00 &euro;`;
      prodField.value = "";
      return;
    }
    let total = 0;
    listEl.innerHTML = cart.map((item, idx) => {
      const sub = item.price * item.qty;
      total += sub;
      return `<div class="d-flex justify-content-between align-items-center border-bottom py-2">
        <div><div class="fw-semibold">${item.name}</div><small class="text-muted">${item.category} &bull; ${item.qty} x ${item.price.toFixed(2)} &euro;</small></div>
        <div class="d-flex align-items-center gap-2">
          <div class="btn-group btn-group-sm" role="group" aria-label="Quantidade de ${item.name}">
            <button type="button" class="btn btn-outline-secondary quantity-btn" data-action="decrease" data-index="${idx}" aria-label="Diminuir quantidade de ${item.name}"><i class="bi bi-dash"></i></button>
            <span class="btn btn-outline-secondary disabled" aria-live="polite">${item.qty}</span>
            <button type="button" class="btn btn-outline-secondary quantity-btn" data-action="increase" data-index="${idx}" aria-label="Aumentar quantidade de ${item.name}"><i class="bi bi-plus"></i></button>
          </div>
          <span class="fw-bold">${sub.toFixed(2)} &euro;</span>
          <button type="button" class="btn btn-sm btn-outline-danger remove-item-btn" data-index="${idx}" aria-label="Remover ${item.name}"><i class="bi bi-trash"></i></button>
        </div>
      </div>`;
    }).join("");
    totalEl.innerHTML = `${total.toFixed(2)} &euro;`;
    prodField.value = cart.map((i) => `- ${i.name} (${i.category}) x${i.qty} = ${(i.price * i.qty).toFixed(2)} EUR`).join("\n") + `\nTotal: ${total.toFixed(2)} EUR`;
  }

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".quantity-btn, .remove-item-btn");
    if (!btn) return;
    const cart = getCart();
    const index = Number(btn.dataset.index);
    if (!Number.isInteger(index) || index < 0 || index >= cart.length) return;

    if (btn.classList.contains("remove-item-btn")) {
      cart.splice(index, 1);
    } else {
      const quantity = Number(cart[index].qty) || 1;
      if (btn.dataset.action === "increase") cart[index].qty = quantity + 1;
      else if (btn.dataset.action === "decrease") {
        if (quantity <= 1) cart.splice(index, 1);
        else cart[index].qty = quantity - 1;
      } else return;
    }

    saveCart(cart);
    renderCart();
  });

  if (clearBtn) clearBtn.addEventListener("click", () => { saveCart([]); renderCart(); });
  renderCart();

  if (typeof emailjs !== "undefined" && typeof EMAIL_CONFIG !== "undefined") {
    emailjs.init({ publicKey: EMAIL_CONFIG.publicKey });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusBox = document.getElementById("order-status");
      const btn = document.getElementById("order-submit-btn");
      if (!getCart().length) {
        statusBox.innerHTML = `<div class="alert alert-warning">Adicione pelo menos um produto ao carrinho.</div>`;
        return;
      }
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner-border spinner-border-sm me-1"></span> A processar...`;
      try {
        await emailjs.send(EMAIL_CONFIG.serviceId, EMAIL_CONFIG.orderTemplateId, {
          nome: form.nome.value,
          telefone: form.telefone.value,
          morada: form.morada.value,
          localidade: form.localidade.value,
          email: form.email.value,
          mensagem: form.mensagem.value,
          produtos_comprados: form.produtos_comprados.value,
          pagamento: form.pagamento.value
        });
        statusBox.innerHTML = `<div class="alert alert-success">Encomenda enviada! Pagamento: <strong>${form.pagamento.value}</strong>.</div>`;
        saveCart([]);
        form.reset();
        renderCart();
      } catch {
        statusBox.innerHTML = `<div class="alert alert-danger">Erro ao enviar a encomenda. Tente novamente.</div>`;
      } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="bi bi-check-circle me-1"></i> Confirmar Compra`;
      }
    });
  }
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-to-cart-btn");
  if (!btn) return;
  addToCart(btn.dataset.name, btn.dataset.category, btn.dataset.price);
  if (btn.dataset.redirect) {
    window.location.href = btn.dataset.redirect;
  }
});

document.addEventListener("DOMContentLoaded", () => {
  loadCommonLayout();
  initSearchPage();
  initMessagePage();
  initCartPage();
});
