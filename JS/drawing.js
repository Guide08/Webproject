/* DRAWING DATA */

const artworks = {

    "01": {
        image: "../img/ชอน/drawing1.png",
        title: "My First Artwork",
        category: "DRAWING",
        concept: "My inspiration and concept",
        artist: "ชอน"
    },

    "02": {
        image: "../img/ซันย่า/Drawing/draw2.jpg",
        title: "Second Artwork",
        category: "DRAWING",
        concept: "Another artwork concept",
        artist: "ซันย่า"
    },

    "03": {
        image: "../img/ซันย่า/Drawing/draw3.jpg",
        title: "Third Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "04": {
        image: "../img/ซันย่า/Drawing/draw4.jpg",
        title: "Fourth Artwork",
        category: "DRAWING",
        concept: "Innovative concept",
        artist: "ซันย่า"
    },

    "05": {
        image: "../img/ซันย่า/Drawing/draw5.jpg",
        title: "Fifth Artwork",
        category: "DRAWING",
        concept: "Unique concept",
        artist: "ซันย่า"
    },

    "06": {
        image: "../img/ซันย่า/Drawing/draw6.jpg",
        title: "Sixth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "07": {
        image: "../img/ซันย่า/Drawing/draw7.jpg",
        title: "Seventh Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "08": {
        image: "../img/ซันย่า/Drawing/draw8.jpg",
        title: "Eighth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "09": {
        image: "../img/ซันย่า/Drawing/draw9.jpg",
        title: "Ninth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "10": {
        image: "../img/ซันย่า/Drawing/draw10.jpg",
        title: "Tenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "11": {
        image: "../img/ซันย่า/Drawing/draw11.jpg",
        title: "Eleventh Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "12": {
        image: "../img/ซันย่า/Drawing/draw12.jpg",
        title: "Twelfth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "13": {
        image: "../img/ซันย่า/Drawing/draw13.jpg",
        title: "Thirteenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "14": {
        image: "../img/ซันย่า/Drawing/draw14.jpg",
        title: "Fourteenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "15": {
        image: "../img/ซันย่า/Drawing/draw15.jpg",
        title: "Fifteenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "16": {
        image: "../img/ซันย่า/Drawing/วาดเขียนภาพ.jpg",
        title: "Sixteenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซันย่า"
    },

    "17": {
        image: "../img/ตาล/ผลงาน/drawing/Box.jpg",
        title: "Seventeenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ตาล"
    },

    "18": {
        image: "../img/ตาล/ผลงาน/drawing/Plate Glass Fork.jpg",
        title: "Eighteenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ตาล"
    },

    "19": {
        image: "../img/เป้อ/drawing/3D Geometry.jpg",
        title: "Nineteenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซุปเปอร์"
    },

    "20": {
        image: "../img/เป้อ/drawing/House Perspective.jpg",
        title: "Twentieth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซุปเปอร์"
    },

    "21": {
        image: "../img/เป้อ/drawing/Leaf.jpg",
        title: "Twenty-First Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซุปเปอร์"
    },

    "22": {
        image: "../img/เมเม่/ผลงาน/draw1.jpg",
        title: "Twenty-Second Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "เมเม่"
    },

    "23": {
        image: "../img/เมเม่/ผลงาน/draw2.jpg",
        title: "Twenty-Third Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "เมเม่"
    }

};

/* ARTIST AVATARS MAPPING */
const artistAvatars = {
    "ชอน": "../img/รูปภาพคน/ชอน.JPG",
    "ซันย่า": "../img/รูปภาพคน/ซันย่า.JPG",
    "ตาล": "../img/รูปภาพคน/ตาล.JPG",
    "ซุปเปอร์": "../img/รูปภาพคน/เป้อ.JPG",
    "เมเม่": "../img/รูปภาพคน/เมเม่.JPG"
};

function setArtistAvatar(imgEl, artistName) {
    if (!imgEl) return;
    const baseCandidates = [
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
        if (attemptIndex < baseCandidates.length) {
            imgEl.src = baseCandidates[attemptIndex];
        } else {
            imgEl.onerror = null;
        }
    };
    imgEl.src = baseCandidates[0];
}

/* LOAD ARTWORK & PAGINATION */
document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    // 1. หน้า detail (drawingdetail.html)
    const detailImage = document.getElementById("detail-image");
    if (detailImage) {
        const ids = Object.keys(artworks).sort((a, b) => a.localeCompare(b));
        const currentId = artworks[id] ? id : ids[0];
        const currentIndex = ids.indexOf(currentId);
        const artwork = artworks[currentId];

        detailImage.src = artwork.image;
        document.getElementById("detail-title").textContent = artwork.title;
        document.getElementById("detail-category").textContent = artwork.category;
        document.getElementById("detail-concept").textContent = artwork.concept;
        document.getElementById("detail-artist").textContent = artwork.artist;

        setArtistAvatar(document.getElementById("detail-avatar"), artwork.artist);

        const navWrap = document.querySelector(".project-navigation");
        const arrows = navWrap ? Array.from(navWrap.querySelectorAll(".arrow-button")) : [];
        const prevArrow = document.getElementById("prevArtwork") || arrows[0] || null;
        const nextArrow = document.getElementById("nextArtwork") || arrows[1] || null;

        const prevId = currentIndex > 0 ? ids[currentIndex - 1] : null;
        const nextId = currentIndex < ids.length - 1 ? ids[currentIndex + 1] : null;

        setupArrow(prevArrow, prevId);
        setupArrow(nextArrow, nextId);
    }

    // 2. หน้า gallery (drawing.html)
    const gallery = document.getElementById("drawingGallery");
    const pagination = document.getElementById("drawingPagination");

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
                const isHeroImage = index === 0;
                const imgLoadingAttr = isHeroImage
                    ? 'decoding="async" fetchpriority="high"'
                    : 'loading="lazy" decoding="async"';

                return `
                    <div class="col">
                        <a href="drawingdetail.html?id=${artId}" class="drawing-card">
                            <div class="drawing-image">
                                <img src="${art.image}" alt="${art.title}" ${imgLoadingAttr}>
                                <span>${art.category}</span>
                            </div>
                            <h2>${art.title}</h2>
                            <div class="drawing-tags">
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

            // ปุ่มลูกศรย้อนกลับ (<)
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

            // ปุ่มเลขหน้า (1, 2, 3, ...)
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

            // ปุ่มลูกศรถัดไป (>)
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
        el.onclick = (e) => e.preventDefault();
    } else {
        el.setAttribute("href", `drawingdetail.html?id=${targetId}`);
        el.removeAttribute("aria-disabled");
        el.classList.remove("is-disabled");
        el.onclick = null;
    }
}