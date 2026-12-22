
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
        const downloadForm = document.getElementById("video-download-form");
        const downloadButton = document.getElementById("video-image-download");
        const downloadStatus = document.getElementById("video-download-status");
        let imageReady = false;
        let currentImageFile = "";
        let currentImageUrl = "";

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
                imageReady = false;
                currentImageFile = imageFile;
                currentImageUrl = "";
                if (downloadForm) {
                    downloadForm.classList.add("d-none");
                    downloadForm.reset();
                }
                if (downloadStatus) downloadStatus.replaceChildren();
                if (downloadButton) {
                    downloadButton.classList.add("d-none");
                    downloadButton.disabled = true;
                    downloadButton.innerHTML = '<i class="bi bi-download me-1"></i>Download';
                }
                if (!imageFile) {
                    image.onload = null;
                    image.onerror = null;
                    image.removeAttribute("src");
                    image.classList.add("d-none");
                    unavailable.classList.remove("d-none");
                } else {
                    image.classList.remove("d-none");
                    unavailable.classList.add("d-none");
                    const imageUrl = `images/tablaturas/videos/${encodeURIComponent(imageFile)}`;
                    image.onload = function () {
                        if (image.src !== new URL(imageUrl, window.location.href).href) return;
                        imageReady = true;
                        currentImageUrl = image.src;
                        if (downloadForm) downloadForm.classList.remove("d-none");
                        if (downloadButton) {
                            downloadButton.disabled = false;
                            downloadButton.classList.remove("d-none");
                        }
                    };
                    image.onerror = function () {
                        imageReady = false;
                        image.classList.add("d-none");
                        unavailable.classList.remove("d-none");
                        if (downloadForm) downloadForm.classList.add("d-none");
                        if (downloadButton) downloadButton.classList.add("d-none");
                    };
                    image.src = imageUrl;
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

        if (downloadForm) {
            downloadForm.addEventListener("submit", async function (event) {
                event.preventDefault();

                if (!downloadButton || !imageReady || !currentImageFile || !currentImageUrl) return;
                if (typeof emailjs === "undefined" || typeof EMAIL_CONFIG === "undefined") {
                    if (downloadStatus) {
                        downloadStatus.innerHTML = '<div class="alert alert-danger py-2">O serviço de envio está indisponível. Tente novamente mais tarde.</div>';
                    }
                    return;
                }

                const formData = new FormData(downloadForm);
                const imageFile = currentImageFile;
                const imageUrl = currentImageUrl;
                const imageTitle = document.getElementById("video-image-title").textContent;
                downloadButton.disabled = true;
                downloadButton.innerHTML = '<span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>A enviar...';
                if (downloadStatus) downloadStatus.replaceChildren();

                try {
                    emailjs.init({ publicKey: EMAIL_CONFIG.publicKey });
                    await emailjs.send(EMAIL_CONFIG.serviceId, EMAIL_CONFIG.contactTemplateId, {
                        nome: formData.get("nome"),
                        telefone: formData.get("telefone"),
                        morada: formData.get("morada"),
                        localidade: formData.get("localidade"),
                        email: formData.get("email"),
                        mensagem: `${formData.get("mensagem")}\n\nImagem para download: ${imageTitle}`
                    });

                    const link = document.createElement("a");
                    link.href = imageUrl;
                    link.download = imageFile;
                    document.body.appendChild(link);
                    link.click();
                    link.remove();
                    downloadForm.reset();
                    if (downloadStatus) {
                        downloadStatus.innerHTML = '<div class="alert alert-success py-2">Dados enviados. O download da imagem foi iniciado.</div>';
                    }
                } catch (error) {
                    console.error("Erro ao enviar os dados do download:", error);
                    if (downloadStatus) {
                        downloadStatus.innerHTML = '<div class="alert alert-danger py-2">Não foi possível enviar os dados. O download não foi iniciado; tente novamente.</div>';
                    }
                } finally {
                    downloadButton.disabled = !imageReady;
                    downloadButton.innerHTML = '<i class="bi bi-download me-1"></i>Download';
                }
            });
        }

    }

    window.VIDEO_CATEGORIES = VIDEO_CATEGORIES;

    document.addEventListener("DOMContentLoaded", initVideosPage);

})();