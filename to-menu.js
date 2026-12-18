(function () {
  const MENU_HTML = `
<nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
  <div class="container">
    <a class="navbar-brand fw-bold" href="index.html">
      <i class="bi bi-music-note-beamed me-2 text-warning"></i>Música &amp; Aulas
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNavbar">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0 align-items-lg-center">
        <li class="nav-item"><a class="nav-link" href="index.html">Inicio</a></li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="videos.html" id="videosSubmenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Videos
          </a>
          <ul class="dropdown-menu dropdown-menu-dark" aria-labelledby="videosSubmenu">
            <li><a class="dropdown-item" href="videos.html?cat=Guitarra%20Portuguesa">Guitarra Portuguesa</a></li>
            <li><a class="dropdown-item" href="videos.html?cat=Guitarra%20Electrica">Guitarra Electrica</a></li>
            <li><a class="dropdown-item" href="videos.html?cat=Viola%20Classica">Viola Classica</a></li>
            <li><a class="dropdown-item" href="videos.html?cat=Viola%20de%20Fado">Viola de Fado</a></li>
            <li><a class="dropdown-item" href="videos.html?cat=Letras%20com%20acordes">Letras com acordes</a></li>
            <li><a class="dropdown-item" href="videos.html?cat=Karaoke">Karaoke</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item" href="videos.html">Todos os Vídeos</a></li>
          </ul>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="produtos.html" id="produtosSubmenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Produtos
          </a>
          <ul class="dropdown-menu dropdown-menu-dark" aria-labelledby="produtosSubmenu">
            <li><a class="dropdown-item" href="produtos.html?cat=Guitarra%20Portuguesa">Guitarra Portuguesa</a></li>
            <li><a class="dropdown-item" href="produtos.html?cat=Guitarra%20Electrica">Guitarra Electrica</a></li>
            <li><a class="dropdown-item" href="produtos.html?cat=Viola%20Classica">Viola Classica</a></li>
            <li><a class="dropdown-item" href="produtos.html?cat=Viola%20de%20Fado">Viola de Fado</a></li>
            <li><a class="dropdown-item" href="produtos.html?cat=Letras%20com%20acordes">Letras com acordes</a></li>
          </ul>
        </li>
        <li class="nav-item"><a class="nav-link" href="estudio.html">Estudio</a></li>
        <li class="nav-item"><a class="nav-link" href="mensagem.html">Mensagem</a></li>
        <li class="nav-item">
          <a class="nav-link" href="carrinho.html">
            <i class="bi bi-cart3 me-1"></i>Cart
            <span id="cart-badge" class="badge bg-warning text-dark ms-1">0</span>
          </a>
        </li>
      </ul>
      <form id="site-search-form" class="d-flex position-relative site-search-form mt-2 mt-lg-0" role="search" action="search.html" method="get" autocomplete="off">
        <div class="input-group input-group-sm">
          <input id="site-search-input" name="q" class="form-control bg-dark text-light border-secondary" type="search" placeholder="Pesquisar no site..." aria-label="Pesquisar no site">
          <button class="btn btn-warning text-dark fw-semibold" type="submit" aria-label="Pesquisar">
            <i class="bi bi-search"></i>
          </button>
        </div>
        <div id="site-search-dropdown" class="site-search-dropdown list-group shadow d-none"></div>
      </form>
    </div>
  </div>
</nav>`;

  const STATIC_CONTENT_INDEX = [
    // Pages
    { type: "Página", title: "Inicio — Aula Online", category: "Navegação", description: "Pacotes de aulas online de 1 hora, 4 horas e 8 horas.", url: "index.html", keywords: "inicio home aula online pacotes" },
    { type: "Página", title: "Vídeos", category: "Navegação", description: "Aulas em vídeo por instrumento: Guitarra Portuguesa, Elétrica, Viola Clássica, Fado, Letras e Karaoke.", url: "videos.html", keywords: "videos youtube aulas instrumento" },
    { type: "Página", title: "Produtos", category: "Navegação", description: "Métodos, cordas, palhetas, cabos, partituras, apoios e livros de fado.", url: "produtos.html", keywords: "produtos loja catalogo comprar" },
    { type: "Página", title: "Estúdio", category: "Navegação", description: "Conheça o nosso estúdio de gravação e ensino musical.", url: "estudio.html", keywords: "estudio gravacao fotografia espaco" },
    { type: "Página", title: "Mensagem", category: "Navegação", description: "Formulário de contacto para dúvidas, marcações e informações.", url: "mensagem.html", keywords: "mensagem contacto email telefone morada" },
    { type: "Página", title: "Carrinho de Compras", category: "Navegação", description: "Rever produtos comprados e finalizar encomenda por PayPal ou Multibanco.", url: "carrinho.html", keywords: "carrinho cart compras encomenda paypal multibanco" },

    // Lessons (index.html)
    { type: "Aula", title: "Aula Online - 1 hora", category: "Aula Online", description: "Ideal para tirar dúvidas pontuais ou experimentar uma aula individual.", price: 30, url: "index.html", keywords: "aula online 1 hora 30 individual" },
    { type: "Aula", title: "Aula Online - 4 horas", category: "Aula Online", description: "Pacote mensal recomendado para evolução consistente (25 €/hora).", price: 100, url: "index.html", keywords: "aula online 4 horas 100 popular mensal" },
    { type: "Aula", title: "Aula Online - 8 horas", category: "Aula Online", description: "Pacote intensivo com o melhor preço por aula (22,50 €/hora).", price: 180, url: "index.html", keywords: "aula online 8 horas 180 intensivo" },

    // Videos (videos.html)
    { type: "Vídeo", title: "Técnica de Dedilho Tradicional", category: "Guitarra Portuguesa", description: "Tag: Guitarra Portuguesa · Aula em vídeo no YouTube.", price: 15, url: "videos.html?cat=Guitarra%20Portuguesa", keywords: "video guitarra portuguesa dedilho tradicional" },
    { type: "Vídeo", title: "Variações em Lá Menor", category: "Guitarra Portuguesa", description: "Tag: Intermédio · Aula em vídeo no YouTube.", price: 20, url: "videos.html?cat=Guitarra%20Portuguesa", keywords: "video guitarra portuguesa variacoes la menor intermedio" },
    { type: "Vídeo", title: "Solos e Escala Pentatónica", category: "Guitarra Electrica", description: "Tag: Rock / Blues · Aula em vídeo no YouTube.", price: 15, url: "videos.html?cat=Guitarra%20Electrica", keywords: "video guitarra electrica solos escala pentatonica rock blues" },
    { type: "Vídeo", title: "Riffs e Palhetada Alternada", category: "Guitarra Electrica", description: "Tag: Técnica · Aula em vídeo no YouTube.", price: 18, url: "videos.html?cat=Guitarra%20Electrica", keywords: "video guitarra electrica riffs palhetada alternada tecnica" },
    { type: "Vídeo", title: "Estudos de Arpejo Clássico", category: "Viola Classica", description: "Tag: Clássico · Aula em vídeo no YouTube.", price: 15, url: "videos.html?cat=Viola%20Classica", keywords: "video viola classica estudos arpejo classico" },
    { type: "Vídeo", title: "Acompanhamento de Fado Corrido", category: "Viola de Fado", description: "Tag: Fado · Aula em vídeo no YouTube.", price: 20, url: "videos.html?cat=Viola%20de%20Fado", keywords: "video viola de fado acompanhamento fado corrido" },
    { type: "Vídeo", title: "Fados Clássicos - Cifras Passo a Passo", category: "Letras com acordes", description: "Tag: Acordes · Aula em vídeo no YouTube.", price: 12, url: "videos.html?cat=Letras%20com%20acordes", keywords: "video letras com acordes fados classicos cifras" },
    { type: "Vídeo", title: "Karaoke Instrumental Fado Tradicional", category: "Karaoke", description: "Tag: Karaoke · Faixa instrumental no YouTube.", price: 10, url: "videos.html?cat=Karaoke", keywords: "video karaoke instrumental fado tradicional" }
  ];

  const FALLBACK_PRODUCTS = [
    { nome: "Método Guitarra Portuguesa Vol 1", categoria: "Guitarra Portuguesa", preco: "25" },
    { nome: "Cordas Guitarra Portuguesa Pro", categoria: "Guitarra Portuguesa", preco: "14" },
    { nome: "Palheta Guitarra Elétrica Pack 6", categoria: "Guitarra Electrica", preco: "6" },
    { nome: "Cabo Instrumento 5m", categoria: "Guitarra Electrica", preco: "18" },
    { nome: "Partituras Clássicas Selecionadas", categoria: "Viola Classica", preco: "20" },
    { nome: "Apoio de Pé Regulável", categoria: "Viola Classica", preco: "15" },
    { nome: "Cordas Viola de Fado", categoria: "Viola de Fado", preco: "16" },
    { nome: "Capotraste Fado Tradicional", categoria: "Viola de Fado", preco: "12" },
    { nome: "Livro 100 Fados com Acordes", categoria: "Letras com acordes", preco: "22" },
    { nome: "Caderno Digital Letras e Cifras", categoria: "Letras com acordes", preco: "10" }
  ];

  let cachedProductItems = null;
  let productsPromise = null;

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mapProductsToIndex(rows) {
    return rows.map((p) => {
      const price = parseFloat(String(p.preco).replace(/[^\d.,]/g, "").replace(",", ".")) || 0;
      return {
        type: "Produto",
        title: p.nome,
        category: p.categoria,
        description: `Produto na categoria ${p.categoria}.`,
        price: price,
        url: `produtos.html?cat=${encodeURIComponent(p.categoria)}`,
        keywords: `produto ${p.nome} ${p.categoria}`
      };
    });
  }

  async function loadSearchCatalog() {
    if (!cachedProductItems) {
      if (!productsPromise) {
        productsPromise = fetch("productlist.txt")
          .then((res) => {
            if (!res.ok) throw new Error("Failed");
            return res.text();
          })
          .then((text) => {
            const parsed = text
              .split(/\r?\n/)
              .map((l) => l.trim())
              .filter((l) => l.includes("_"))
              .map((l) => {
                const [nome = "", categoria = "", preco = "0"] = l.split("_");
                return { nome: nome.trim(), categoria: categoria.trim(), preco: preco.trim() };
              });
            cachedProductItems = mapProductsToIndex(parsed.length ? parsed : FALLBACK_PRODUCTS);
          })
          .catch(() => {
            cachedProductItems = mapProductsToIndex(FALLBACK_PRODUCTS);
          });
      }
      await productsPromise;
    }

    const baseItems = Array.isArray(window.VIDEOS_DATA)
      ? STATIC_CONTENT_INDEX.filter((item) => item.type !== "Vídeo").concat(
          window.VIDEOS_DATA.map((v) => {
            const cat = v.tag || v.category || "";
            return {
              type: "Vídeo",
              title: v.title,
              category: cat,
              description: `Youtube ID: ${v.youtubeID || v.youtubeId || ""} · Tag: ${cat}.`,
              price: Number(v.price) || 0,
              url: `videos.html?cat=${encodeURIComponent(cat)}`,
              keywords: `video ${v.title} ${cat} ${v.youtubeID || v.youtubeId || ""}`
            };
          })
        )
      : STATIC_CONTENT_INDEX;

    return baseItems.concat(cachedProductItems || []);
  }

  async function siteSearch(query) {
    const cleanQuery = normalizeText(query).trim();
    const catalog = await loadSearchCatalog();
    if (!cleanQuery) return [];

    const terms = cleanQuery.split(/\s+/).filter(Boolean);
    return catalog.filter((item) => {
      const haystack = normalizeText(
        `${item.type} ${item.title} ${item.category} ${item.description} ${item.keywords}`
      );
      return terms.every((term) => haystack.includes(term));
    });
  }

  function getCartCount() {
    try {
      const cart = JSON.parse(localStorage.getItem("music_site_cart")) || [];
      return cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    } catch {
      return 0;
    }
  }

  function updateMenuCartBadge() {
    const badge = document.getElementById("cart-badge");
    if (badge) {
      badge.textContent = String(getCartCount());
    }
  }

  function highlightDropdownItems(dropdownToggleId, menuContainer) {
    const toggle = menuContainer.querySelector(`#${dropdownToggleId}`);
    if (!toggle) return;
    const dropdown = toggle.closest(".dropdown");
    if (!dropdown) return;

    toggle.classList.add("active", "text-warning", "fw-semibold");

    const catParam = new URLSearchParams(window.location.search).get("cat");
    dropdown.querySelectorAll(".dropdown-item").forEach((item) => {
      const itemCat = new URL(item.href, window.location.href).searchParams.get("cat");
      if (catParam && itemCat === catParam) {
        item.classList.add("active");
      } else if (!catParam && !itemCat) {
        item.classList.add("active");
      }
    });
  }

  function highlightActiveNav(menuContainer) {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    menuContainer.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === currentPage) {
        link.classList.add("active", "text-warning", "fw-semibold");
      }
    });

    if (currentPage === "videos.html") {
      highlightDropdownItems("videosSubmenu", menuContainer);
    } else if (currentPage === "produtos.html") {
      highlightDropdownItems("produtosSubmenu", menuContainer);
    }
  }

  function wireSearchBox(menuContainer) {
    const form = menuContainer.querySelector("#site-search-form");
    const input = menuContainer.querySelector("#site-search-input");
    const dropdown = menuContainer.querySelector("#site-search-dropdown");
    if (!form || !input || !dropdown) return;

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    if (currentPage === "search.html") {
      const qParam = new URLSearchParams(window.location.search).get("q") || "";
      if (qParam) input.value = qParam;
    }

    let searchTimer = null;

    function hideDropdown() {
      dropdown.classList.add("d-none");
    }

    async function updateLiveResults(query) {
      const trimmed = query.trim();
      if (trimmed.length < 2) {
        dropdown.innerHTML = "";
        hideDropdown();
        return;
      }

      const results = await siteSearch(trimmed);
      if (input.value.trim() !== trimmed) return;

      if (!results.length) {
        dropdown.innerHTML = `
          <div class="list-group-item text-muted small py-2">
            Sem resultados para "<strong>${escapeHtml(trimmed)}</strong>".
          </div>`;
        dropdown.classList.remove("d-none");
        return;
      }

      const topResults = results.slice(0, 6);
      const moreItem = results.length > 6
        ? `<a href="search.html?q=${encodeURIComponent(trimmed)}" class="list-group-item list-group-item-action text-center fw-semibold small bg-light text-dark">
             Ver todos os ${results.length} resultados
           </a>`
        : `<a href="search.html?q=${encodeURIComponent(trimmed)}" class="list-group-item list-group-item-action text-center fw-semibold small bg-light text-dark">
             Abrir página de pesquisa
           </a>`;

      dropdown.innerHTML = topResults.map((item) => `
        <a href="${item.url}" class="list-group-item list-group-item-action py-2">
          <div class="d-flex justify-content-between align-items-center gap-2">
            <span class="fw-semibold small text-dark text-truncate">${escapeHtml(item.title)}</span>
            <span class="badge bg-dark text-warning flex-shrink-0">${escapeHtml(item.type)}</span>
          </div>
          <div class="small text-muted text-truncate">${escapeHtml(item.category)}${typeof item.price === "number" ? ` · ${item.price.toFixed(2)} €` : ""}</div>
        </a>`).join("") + moreItem;

      dropdown.classList.remove("d-none");
    }

    input.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => updateLiveResults(input.value), 120);
    });

    input.addEventListener("focus", () => {
      if (input.value.trim().length >= 2 && dropdown.innerHTML.trim()) {
        dropdown.classList.remove("d-none");
      }
    });

    form.addEventListener("submit", (e) => {
      const q = input.value.trim();
      if (!q) {
        e.preventDefault();
        input.focus();
        return;
      }
      hideDropdown();
    });

    document.addEventListener("click", (e) => {
      if (!form.contains(e.target)) {
        hideDropdown();
      }
    });
  }

  function renderTopMenu() {
    const menuContainer = document.getElementById("zone-menu");
    if (!menuContainer) return false;

    menuContainer.innerHTML = MENU_HTML;
    highlightActiveNav(menuContainer);
    updateMenuCartBadge();
    wireSearchBox(menuContainer);
    return true;
  }

  window.renderTopMenu = renderTopMenu;
  window.updateMenuCartBadge = updateMenuCartBadge;
  window.siteSearch = siteSearch;
  window.loadSearchCatalog = loadSearchCatalog;

  // Render immediately if #zone-menu is already above this <script> tag,
  // otherwise wait for DOMContentLoaded.
  if (!renderTopMenu()) {
    document.addEventListener("DOMContentLoaded", renderTopMenu);
  }

  window.addEventListener("storage", function (e) {
    if (e.key === "music_site_cart") {
      updateMenuCartBadge();
    }
  });
})();
