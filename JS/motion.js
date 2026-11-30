/* MOTION DATA */

const artworks = {

    "01": {
        video: "../img/chon/motion.mp4",
        poster: "",
        title: "First Motion Work",
        category: "MOTION",
        concept: "My inspiration and concept",
        artist: "ชอน"
    },

    "02": {
        video: "../img/tong/motion.mp4",
        poster: "",
        title: "Second Motion Work",
        category: "MOTION",
        concept: "Another motion concept",
        artist: "ตอง"
    },

    "03": {
        video: "../img/tan/pic/motion/motion1.mp4",
        poster: "",
        title: " Geometric Loop Motion Graphic",
        category: "MOTION",
        concept: "A third motion concept",
        artist: "ตาล"
    },

    "04": {
        video: "../img/tan/pic/motion/motion2.mp4",
        poster: "",
        title: "Multiple Visions (Building Projection Mapping)",
        category: "MOTION",
        concept: "Motion design concept",
        artist: "ตาล"
    },

    "05": {
        video: "../img/pond/Motion/pond_sun.mp4",
        poster: "",
        title: "Fifth Motion Work",
        category: "MOTION",
        concept: "Collaborative motion concept",
        artist: "ปอน"
    },

    "06": {
        video: "../img/per/Motion/PINBALL.mp4",
        poster: "",
        title: "Sixth Motion Work",
        category: "MOTION",
        concept: "Pinball motion concept",
        artist: "ซุปเปอร์"
    },

    "07": {
        video: "../img/per/Motion/CARTOON.mp4",
        poster: "",
        title: "Seventh Motion Work",
        category: "MOTION",
        concept: "Cartoon motion concept",
        artist: "ซุปเปอร์"
    },

    "08": {
        video: "../img/meme/pic/100_.mp4",
        poster: "",
        title: "Eighth Motion Work",
        category: "MOTION",
        concept: "Creative motion concept",
        artist: "เมเม่"
    },

    "09": {
        video: "../img/meme/pic/ตอง_เม่.mp4",
        poster: "",
        title: "Ninth Motion Work",
        category: "MOTION",
        concept: "Collaborative motion concept",
        artist: "เมเม่"
    }

};

/* ARTIST AVATARS MAPPING */
const artistAvatars = {
    "ชอน": "../img/team/chon.JPG",
    "ตอง": "../img/team/tong.jpg",
    "ตาล": "../img/team/tan.jpg",
    "ปอน": "../img/team/pond.jpg",
    "ซุปเปอร์": "../img/team/per.jpg",
    "เมเม่": "../img/team/meme.jpg"
};

function setArtistAvatar(imgEl, artistName) {
    if (!imgEl) return;
    const candidates = [
        artistAvatars[artistName],
        `../img/รูปภาพคน/${artistName}.JPG`,
        `../img/รูปภาพคน/${artistName}.jpg`,
        `../img/รูปภาพคน/${artistName}.png`,
        `../img/รูปภาพคน/${artistName}.jpeg`,
        `../img/${artistName}/รูปภาพคน/${artistName}.JPG`,
        `../img/${artistName}/${artistName}.jpg`
    ].filter(Boolean);

    let attemptIndex = 0;
    imgEl.alt = artistName;
    imgEl.onerror = () => {
        attemptIndex += 1;
        if (attemptIndex < candidates.length) {
            imgEl.src = candidates[attemptIndex];
        } else {
            imgEl.onerror = null;
        }
    };
    imgEl.src = candidates[0];
}

/* LOAD MOTION & PAGINATION */
document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    // 1. หน้า motiondetail.html
    const detailVideo = document.getElementById("detail-video");
    if (detailVideo) {
        const ids = Object.keys(artworks).sort((a, b) => a.localeCompare(b));
        const currentId = artworks[id] ? id : ids[0];
        const currentIndex = ids.indexOf(currentId);
        const artwork = artworks[currentId];

        detailVideo.src = artwork.video;
        if (artwork.poster) {
            detailVideo.poster = artwork.poster;
        }
        detailVideo.load();

        document.getElementById("detail-title").textContent = artwork.title;
        document.getElementById("detail-category").textContent = artwork.category;
        document.getElementById("detail-concept").textContent = artwork.concept;
        document.getElementById("detail-artist").textContent = artwork.artist;

        setArtistAvatar(document.getElementById("detail-avatar"), artwork.artist);

        const prevArrow = document.getElementById("prevArtwork");
        const nextArrow = document.getElementById("nextArtwork");

        const prevId = currentIndex > 0 ? ids[currentIndex - 1] : null;
        const nextId = currentIndex < ids.length - 1 ? ids[currentIndex + 1] : null;

        setupArrow(prevArrow, prevId);
        setupArrow(nextArrow, nextId);
    }

    // 2. หน้า motion.html
    const gallery = document.getElementById("motionGallery");
    const pagination = document.getElementById("motionPagination");

    if (gallery && pagination) {
        const artworkList = Object.entries(artworks).sort((a, b) => a[0].localeCompare(b[0]));
        const itemsPerPage = 9; // ล็อกหน้าละ 9 ผลงาน (3x3)
        const totalPages = Math.ceil(artworkList.length / itemsPerPage);
        let currentPage = 1;

        function renderPage(page) {
            currentPage = Math.max(1, Math.min(page, totalPages));
            const start = (currentPage - 1) * itemsPerPage;
            const end = start + itemsPerPage;
            const pageItems = artworkList.slice(start, end);

            gallery.innerHTML = pageItems.map(([artId, art], index) => {
                const preloadAttr = index < 3 ? 'preload="metadata"' : 'preload="none"';
                const posterAttr = art.poster ? ` poster="${art.poster}"` : "";

                return `
                    <div class="col">
                        <a href="motiondetail.html?id=${artId}" class="motion-card">
                            <div class="motion-image">
                                <video src="${art.video}"${posterAttr} autoplay muted loop playsinline ${preloadAttr}></video>
                                <span>${art.category}</span>
                            </div>
                            <h2>${art.title}</h2>
                            <div class="motion-tags">
                                <span>${art.category}</span>
                                <span>${art.artist}</span>
                            </div>
                        </a>
                    </div>
                `;
            }).join("");

            renderControls();
        }

        function renderControls() {
            if (totalPages <= 1) {
                pagination.style.display = "none";
                return;
            }
            pagination.style.display = "flex";
            pagination.innerHTML = "";

            const prevBtn = document.createElement("button");
            prevBtn.type = "button";
            prevBtn.className = "page-btn page-arrow";
            prevBtn.innerHTML = "&lsaquo;";
            prevBtn.setAttribute("aria-label", "Previous page");
            prevBtn.disabled = currentPage === 1;
            prevBtn.addEventListener("click", () => {
                if (currentPage > 1) {
                    renderPage(currentPage - 1);
                    gallery.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            });
            pagination.appendChild(prevBtn);

            for (let i = 1; i <= totalPages; i++) {
                const pageBtn = document.createElement("button");
                pageBtn.type = "button";
                pageBtn.className = `page-btn${i === currentPage ? " active" : ""}`;
                pageBtn.textContent = i;
                pageBtn.setAttribute("aria-label", `Page ${i}`);
                if (i === currentPage) pageBtn.setAttribute("aria-current", "page");
                pageBtn.addEventListener("click", () => {
                    if (i !== currentPage) {
                        renderPage(i);
                        gallery.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                });
                pagination.appendChild(pageBtn);
            }

            const nextBtn = document.createElement("button");
            nextBtn.type = "button";
            nextBtn.className = "page-btn page-arrow";
            nextBtn.innerHTML = "&rsaquo;";
            nextBtn.setAttribute("aria-label", "Next page");
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.addEventListener("click", () => {
                if (currentPage < totalPages) {
                    renderPage(currentPage + 1);
                    gallery.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            });
            pagination.appendChild(nextBtn);
        }

        renderPage(1);
    }
});

function setupArrow(el, targetId) {
    if (!el) return;

    if (!targetId) {
        el.setAttribute("href", "javascript:void(0)");
        el.setAttribute("aria-disabled", "true");
        el.classList.add("is-disabled");
        el.onclick = (e) => {
            e.preventDefault();
            return false;
        };
    } else {
        el.setAttribute("href", `motiondetail.html?id=${targetId}`);
        el.removeAttribute("aria-disabled");
        el.classList.remove("is-disabled");
        el.onclick = null;
    }
}