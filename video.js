
(function () {

    const VIDEO_CATEGORIES = [
        "Guitarra Portuguesa",
        "Guitarra Electrica",
        "Viola Classica",
        "Viola de Fado",
        "Letras com acordes",
        "Karaoke"
    ];

    function normalizeText(value) {
        return String(value || "")
            .trim()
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

    function initVideosPage() {

        const container = document.getElementById("video-cards") ||
            document.getElementById("videos-container");
        const titleEl = document.getElementById("videos-title");
        const subtitleEl = document.getElementById("videos-subtitle");

        if (!container) return;

        const videos = Array.isArray(window.VIDEOS_DATA)
            ? window.VIDEOS_DATA
            : [];

        const selectedCategory =
            new URLSearchParams(window.location.search).get("cat");

        if (selectedCategory) {

            if (titleEl)
                titleEl.textContent = "Vídeos — " + selectedCategory;

            if (subtitleEl) {
                subtitleEl.innerHTML =
                    'Categoria selecionada no submenu. ' +
                    '<a href="videos.html" class="link-dark">Ver todos os vídeos</a>';
            }
        }

        const list = selectedCategory
            ? videos.filter(function (v) {
                const itemCategory = v.tag || v.category || "";
                return normalizeText(itemCategory) === normalizeText(selectedCategory);
            })
            : videos;

        container.innerHTML = list.length
            ? list.map(function (v) {

                const ytId = v.youtubeID || v.youtubeId || "";
                const tag = v.tag || v.category || "";
                const price = Number(v.price) || 0;

                const validVideo =
                    /^[a-zA-Z0-9_-]{11}$/.test(ytId);

                return `
                <div class="col-md-6 col-lg-4">

                    <div class="card h-100 shadow-sm border-0 overflow-hidden"
                         data-video-id="${escapeHtml(v.id || "")}">

                        <div class="video-player-container">

                            ${validVideo ? `
                                <button type="button"
                                        class="video-play-btn p-0 border-0 w-100"
                                        data-youtube-id="${escapeHtml(ytId)}"
                                        aria-label="Reproduzir ${escapeHtml(v.title)}">

                                    <img src="https://img.youtube.com/vi/${encodeURIComponent(ytId)}/hqdefault.jpg"
                                         alt="${escapeHtml(v.title)}"
                                         class="card-img-top video-thumb">

                                    <span class="video-play-icon">
                                        <i class="bi bi-play-circle-fill"></i>
                                    </span>

                                </button>
                            ` : `
                                <div class="bg-dark text-white text-center p-5">
                                    <i class="bi bi-camera-video fs-1"></i>
                                    <p class="mb-0">Vídeo indisponível</p>
                                </div>
                            `}

                        </div>

                        <div class="card-body d-flex flex-column justify-content-between">

                            <div>

                                <h5 class="card-title fw-bold mb-3 text-center">
                                    ${escapeHtml(v.title)}
                                </h5>

                                <p class="card-text small mb-0 text-center">
                                    <span class="badge bg-warning text-dark">
                                        ${escapeHtml(tag)}
                                    </span>
                                </p>

                            </div>

                            <div class="mt-3 pt-3 border-top d-flex justify-content-between align-items-center">

                                <span class="fw-bold">
                                    ${price.toFixed(2)} &euro;
                                </span>

                                <div class="d-flex gap-2">
                                    <button type="button"
                                            class="btn btn-outline-dark btn-sm video-image-btn"
                                            data-image-title="${escapeHtml(v.title)}"
                                            data-image-file="${escapeHtml(v.imageFile || "")}">
                                        <i class="bi bi-eye me-1"></i>Ver
                                    </button>
                                    <button type="button"
                                            class="btn btn-dark btn-sm add-to-cart-btn"
                                            data-name="${escapeHtml(v.title)}"
                                            data-category="${escapeHtml(tag)}"
                                            data-price="${price}">
                                        <i class="bi bi-cart-plus me-1"></i>Comprar
                                    </button>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>`;

            }).join("")

            : '<div class="col-12 text-center text-muted py-4">Sem vídeos nesta categoria.</div>';

        // Play video inside the card

        container.addEventListener("click", function (event) {

            const imageButton = event.target.closest(".video-image-btn");

            if (imageButton) {
                const modalEl = document.getElementById("videoImageModal");
                const modalTitle = document.getElementById("video-image-title");
                const image = document.getElementById("video-image-preview");
                const unavailable = document.getElementById("video-image-unavailable");
                const imageTitle = imageButton.getAttribute("data-image-title") || "";
                const imageFile = imageButton.getAttribute("data-image-file") || "";

                if (!modalEl || !image || !unavailable) return;

                if (modalTitle) modalTitle.textContent = imageTitle;
                image.alt = imageTitle;
                if (!imageFile) {
                    image.onerror = null;
                    image.removeAttribute("src");
                    image.classList.add("d-none");
                    unavailable.classList.remove("d-none");
                } else {
                    image.classList.remove("d-none");
                    unavailable.classList.add("d-none");
                    image.onerror = function () {
                        image.classList.add("d-none");
                        unavailable.classList.remove("d-none");
                    };
                    image.src = `images/tablaturas/videos/${encodeURIComponent(imageFile)}`;
                }
                bootstrap.Modal.getOrCreateInstance(modalEl).show();
                return;
            }

            const button = event.target.closest(".video-play-btn");

            if (!button) return;

            const youtubeID = button.getAttribute("data-youtube-id");

            if (!youtubeID) return;

            const playerContainer = button.parentElement;

            playerContainer.innerHTML = `
                <div class="ratio ratio-16x9">

                    <iframe
                        src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeID)}?autoplay=1"
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen>
                    </iframe>

                </div>
            `;

        });

    }

    window.VIDEO_CATEGORIES = VIDEO_CATEGORIES;

    document.addEventListener("DOMContentLoaded", initVideosPage);

})();