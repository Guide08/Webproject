/* PHOTO DATA */

const artworks = {

    "01": {
        image: "../img/ชอน/photo1.jpg",
        title: "My First Artwork",
        category: "GRAPHIC DESIGN",
        concept: "My inspiration and concept",
        artist: "ชอน"
    },

    "02": {
        image: "../img/ตาล/ผลงาน/photo/photo1.jpg",
        title: "Second Artwork",
        category: "Graphic Design",
        concept: "Another artwork concept",
        artist: "ตาล"
    },

    "03": {
        image: "../img/ตาล/ผลงาน/photo/photo2.jpg",
        title: "Third Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ตาล"
    },

    "04": {
        image: "../img/บิง/รูป/photo1.png",
        title: "Fourth Artwork",
        category: "DRAWING",
        concept: "Innovative concept",
        artist: "บิง"
    },

    "05": {
        image: "../img/บิง/รูป/photo2.jpg",
        title: "Fifth Artwork",
        category: "DRAWING",
        concept: "Unique concept",
        artist: "บิง"
    },

    "06": {
        image: "../img/บิง/รูป/photo3.jpg",
        title: "Sixth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "บิง"
    },

    "07": {
        image: "../img/บิง/รูป/photo4.jpg",
        title: "Seventh Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "บิง"
    },

    "08": {
        image: "../img/ปอน/Photo/photo1.jpg",
        title: "Eighth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ปอน"
    },

    "09": {
        image: "../img/ปอน/Photo/photo2.jpg",
        title: "Ninth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ปอน"
    },

    "10": {
        image: "../img/ปอน/Photo/photo3.jpg",
        title: "Tenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ปอน"
    },

    "11": {
        image: "../img/ปอน/Photo/photo4.jpg",
        title: "Eleventh Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ปอน"
    },

    "12": {
        image: "../img/เป้อ/Photo/photo1.jpg",
        title: "Twelfth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซุปเปอร์"
    },

    "13": {
        image: "../img/เป้อ/Photo/photo2.jpg",
        title: "Thirteenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซุปเปอร์"
    },

    "14": {
        image: "../img/เป้อ/Photo/photo3.jpg",
        title: "Fourteenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "ซุปเปอร์"
    },

    "15": {
        image: "../img/แฮม/photo1.png",
        title: "Fifteenth Artwork",
        category: "DRAWING",
        concept: "Creative inspiration",
        artist: "แฮม"
    }

};

/* ARTIST AVATARS MAPPING */
const artistAvatars = {
    "ชอน": "../img/รูปภาพคน/ชอน.JPG",
    "ตาล": "../img/รูปภาพคน/ตาล.JPG",
    "บิง": "../img/รูปภาพคน/บิง.JPG",
    "ปอน": "../img/รูปภาพคน/ปอน.JPG",
    "ซุปเปอร์": "../img/รูปภาพคน/เป้อ.JPG",
    "แฮม": "../img/รูปภาพคน/แฮม.JPG"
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

/* LOAD ARTWORK & PAGINATION */
document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const detailImage = document.getElementById("detail-image");
    if (detailImage) {
        const ids = Object.keys(artworks).sort((a, b) => a.localeCompare(b));
        const currentId = artworks[id] ? id : ids[0];
        const currentIndex = ids.indexOf(currentId);
        const artwork = artworks[currentId];

        detailImage.src = artwork.image;
        detailImage.alt = artwork.title;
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

    const gallery = document.getElementById("photoGallery");
    const pagination = document.getElementById("photoPagination");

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
                        <a href="photodetail.html?id=${artId}" class="photo-card">
                            <div class="photo-image">
                                <img src="${art.image}" alt="${art.title}" ${imgLoadingAttr}>
                                <span>${art.category}</span>
                            </div>
                            <h2>${art.title}</h2>
                            <div class="photo-tags">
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
        el.onclick = (e) => {
            e.preventDefault();
            return false;
        };
    } else {
        el.setAttribute("href", `photodetail.html?id=${targetId}`);
        el.removeAttribute("aria-disabled");
        el.classList.remove("is-disabled");
        el.onclick = null;
    }
}