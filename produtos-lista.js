(function () {
  const PRODUCT_CATEGORIES = [
    "Guitarra Portuguesa",
    "Guitarra Electrica",
    "Viola Classica",
    "Viola de Fado",
    "Letras com acordes"
  ];

  function parseProductLines(text) {
    return String(text || "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && line.includes("_"))
      .map((line, index) => {
        const parts = line.split("_").map((part) => part.trim());
        const categoryPriceTitle = /^\d+(?:[.,]\d+)?$/.test(parts[1] || "");
        const titulo = categoryPriceTitle
          ? parts.slice(2).join("_").trim()
          : (parts[0] || "").trim();
        const categoria = categoryPriceTitle
          ? (parts[0] || "").trim()
          : (parts[1] || "").trim();
        const precoRaw = categoryPriceTitle
          ? parts[1]
          : (parts[2] || "0");
        const preco = parseFloat(precoRaw.replace(/[^\d.,]/g, "").replace(",", ".")) || 0;
        return {
          id: `prod-${index + 1}`,
          titulo,
          categoria,
          preco,
          precoRaw
        };
      })
      .filter((item) => item.titulo && item.categoria);
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function loadProductList() {
    const res = await fetch("productlist.txt");
    if (!res.ok) {
      throw new Error("Não foi possível ler productlist.txt");
    }
    const text = await res.text();
    return parseProductLines(text);
  }

  function normalizeCategory(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function matchAllowedCategory(catParam) {
    if (!catParam) return null;
    const target = normalizeCategory(catParam);
    return PRODUCT_CATEGORIES.find((c) => normalizeCategory(c) === target) || null;
  }

  async function initProdutosLista() {
    const listSection = document.getElementById("products-list-section");
    const emptyPrompt = document.getElementById("products-empty-prompt");
    const tbody = document.getElementById("products-table-body");
    const paginationEl = document.getElementById("products-pagination");
    const pageInfoEl = document.getElementById("products-page-info");
    const pageSizeSelect = document.getElementById("products-page-size");
    const alertBox = document.getElementById("product-alert");
    const titleEl = document.getElementById("products-title");
    const subtitleEl = document.getElementById("products-subtitle");
    if (!tbody || !listSection || !emptyPrompt) return;

    const rawCat = new URLSearchParams(window.location.search).get("cat");
    const selectedCategory = matchAllowedCategory(rawCat);

    // Mostrar produtos só quando escolhidos no submenu de produtos
    if (!selectedCategory) {
      listSection.classList.add("d-none");
      emptyPrompt.classList.remove("d-none");
      if (titleEl) titleEl.textContent = "Produtos";
      if (subtitleEl) {
        subtitleEl.innerHTML =
          'Escolha uma categoria no submenu <strong>Produtos</strong> do menu superior para visualizar os produtos.';
      }
      return;
    }

    emptyPrompt.classList.add("d-none");
    listSection.classList.remove("d-none");

    if (titleEl) titleEl.textContent = `Produtos — ${selectedCategory}`;
    if (subtitleEl) {
      subtitleEl.textContent = `Listagem da categoria ${selectedCategory} carregada a partir de productlist.txt.`;
    }

    let allProducts = [];
    try {
      allProducts = await loadProductList();
    } catch {
      if (alertBox) {
        alertBox.innerHTML =
          '<div class="alert alert-warning">Não foi possível ler <code>productlist.txt</code> na pasta raiz. Abra o projeto com um servidor local (ex.: Live Server).</div>';
      }
      tbody.innerHTML =
        '<tr><td colspan="3" class="text-center text-muted py-4">Erro ao carregar productlist.txt</td></tr>';
      return;
    }

    const filteredProducts = allProducts.filter(
      (p) => normalizeCategory(p.categoria) === normalizeCategory(selectedCategory)
    );

    let currentPage = 1;
    let pageSize = Number(pageSizeSelect ? pageSizeSelect.value : 5) || 5;

    function openProductInfo(product) {
      const modalEl = document.getElementById("productInfoModal");
      if (!modalEl) return;
      const modalTitle = document.getElementById("product-modal-title");
      const modalCategory = document.getElementById("product-modal-category");
      const modalPrice = document.getElementById("product-modal-price");
      const modalBuyBtn = document.getElementById("product-modal-buy-btn");

      if (modalTitle) modalTitle.textContent = product.titulo;
      if (modalCategory) modalCategory.textContent = product.categoria;
      if (modalPrice) modalPrice.textContent = `${product.preco.toFixed(2)} €`;
      if (modalBuyBtn) {
        modalBuyBtn.onclick = function () {
          if (typeof window.addToCart === "function") {
            window.addToCart(product.titulo, product.categoria, product.preco);
          }
          const modalInstance = bootstrap.Modal.getInstance(modalEl);
          if (modalInstance) modalInstance.hide();
        };
      }

      const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
    }

    function renderPagination(totalItems, totalPages) {
      if (!paginationEl) return;

      if (totalItems === 0) {
        paginationEl.innerHTML = "";
        if (pageInfoEl) pageInfoEl.textContent = "0 produtos";
        return;
      }

      const startIdx = (currentPage - 1) * pageSize + 1;
      const endIdx = Math.min(currentPage * pageSize, totalItems);
      if (pageInfoEl) {
        pageInfoEl.textContent = `A mostrar ${startIdx}–${endIdx} de ${totalItems} produto${totalItems === 1 ? "" : "s"} (Página ${currentPage} de ${totalPages})`;
      }

      const pages = [];
      for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
          pages.push(i);
        } else if (pages[pages.length - 1] !== "...") {
          pages.push("...");
        }
      }

      let html = `
        <li class="page-item ${currentPage <= 1 ? "disabled" : ""}">
          <button type="button" class="page-link" data-page="${currentPage - 1}" aria-label="Anterior">&laquo;</button>
        </li>`;

      pages.forEach((p) => {
        if (p === "...") {
          html += '<li class="page-item disabled"><span class="page-link">...</span></li>';
        } else {
          html += `
            <li class="page-item ${p === currentPage ? "active" : ""}">
              <button type="button" class="page-link" data-page="${p}">${p}</button>
            </li>`;
        }
      });

      html += `
        <li class="page-item ${currentPage >= totalPages ? "disabled" : ""}">
          <button type="button" class="page-link" data-page="${currentPage + 1}" aria-label="Seguinte">&raquo;</button>
        </li>`;

      paginationEl.innerHTML = html;
    }

    function renderPage() {
      const totalItems = filteredProducts.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
      if (currentPage > totalPages) currentPage = totalPages;
      if (currentPage < 1) currentPage = 1;

      const start = (currentPage - 1) * pageSize;
      const pageItems = filteredProducts.slice(start, start + pageSize);

      if (!pageItems.length) {
        tbody.innerHTML =
          '<tr><td colspan="3" class="text-center text-muted py-4">Nenhum produto encontrado nesta categoria.</td></tr>';
        renderPagination(0, 1);
        return;
      }

      tbody.innerHTML = pageItems
        .map(
          (p, idx) => `
          <tr>
            <td class="fw-semibold">${escapeHtml(p.titulo)}</td>
            <td class="text-end text-nowrap pe-1"><span class="badge bg-secondary">${escapeHtml(p.categoria)}</span></td>
            <td class="text-end text-nowrap ps-1">
              <button type="button" class="btn btn-dark btn-sm product-info-btn" data-index="${start + idx}">
                <i class="bi bi-info-circle me-1"></i> Informação
              </button>
            </td>
          </tr>`
        )
        .join("");

      renderPagination(totalItems, totalPages);
    }

    tbody.addEventListener("click", (e) => {
      const btn = e.target.closest(".product-info-btn");
      if (!btn) return;
      const idx = Number(btn.dataset.index);
      const product = filteredProducts[idx];
      if (product) openProductInfo(product);
    });

    if (paginationEl) {
      paginationEl.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-page]");
        if (!btn) return;
        const targetPage = Number(btn.dataset.page);
        if (!Number.isNaN(targetPage)) {
          currentPage = targetPage;
          renderPage();
        }
      });
    }

    if (pageSizeSelect) {
      pageSizeSelect.addEventListener("change", () => {
        pageSize = Number(pageSizeSelect.value) || 5;
        currentPage = 1;
        renderPage();
      });
    }

    renderPage();
  }

  window.PRODUCT_CATEGORIES = PRODUCT_CATEGORIES;
  window.loadProductList = loadProductList;
  window.parseProductLines = parseProductLines;

  document.addEventListener("DOMContentLoaded", initProdutosLista);
})();
