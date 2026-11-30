/* PHOTO DATA */

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

function scrollToVeryTop() {
    const htmlEl = document.documentElement;
    const prevBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = "auto";

    window.scrollTo(0, 0);
    htmlEl.scrollTop = 0;
    document.body.scrollTop = 0;

    requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        htmlEl.scrollTop = 0;
        document.body.scrollTop = 0;
        htmlEl.style.scrollBehavior = prevBehavior;
    });
}

window.addEventListener("pageshow", scrollToVeryTop);

const artworks = {

    "01": {
        image: "../img/chon/photo1.jpg",
        title: "First Artwork",
        category: "PHOGRAPHY",
        concept: "A long-exposure photograph capturing fluid trails of golden-white light swirling around a central figure at dusk. By blending slow shutter control with expressive motion, this piece transforms simple light movement into dynamic visual energy against a calm park backdrop.",
        artist: "ชอน"
    },

    "02": {
        image: "../img/tan/pic/photo/photo1.jpg",
        title: "Giving (The Banana Metaphor)",
        category: "PHOGRAPHY",
        concept: "A low-key conceptual portrait pairing dramatic studio-style lighting with an unexpected, humorous everyday moment. Using a shallow depth of field to keep the peeled banana crisp while softly blurring the expression behind it, this shot balances technical control with lighthearted personality.",
        artist: "ตาล"
    },

    "03": {
        image: "../img/tan/pic/photo/photo2.jpg",
        title: "Joy in Motion",
        category: "PHOGRAPHY",
        concept: "A candid outdoor photograph capturing genuine laughter and mid-air movement on playground swings. Using a fast shutter speed to freeze dynamic diagonal lines in warm afternoon light, this shot preserves the effortless joy of youth and friendship.",
        artist: "ตาล"
    },

    "04": {
        image: "../img/bing/pic/photo1.png",
        title: "Fourth Artwork",
        category: "PHOGRAPHY",
        concept: "A promotional photograph and graphic composition capturing a student standing at the threshold of the Faculty of Industrial Education and Technology. Shot from a low symmetrical angle with selective blue accents and bold white typography, the piece symbolizes ambition, discovery, and the beginning of a creative journey in multimedia.",
        artist: "บิง"
    },

    "05": {
        image: "../img/bing/pic/photo2.jpg",
        title: "Fifth Artwork",
        category: "PHOGRAPHY",
        concept: "An architectural and landscape photograph capturing a wooden gable-roofed building nestled among evergreens under a soft overcast sky. Guided by a stone pathway and natural earth tones, the composition evokes stillness, warmth, and a peaceful escape into nature.",
        artist: "บิง"
    },

    "06": {
        image: "../img/bing/pic/photo3.jpg",
        title: "Sixth Artwork",
        category: "PHOGRAPHY",
        concept: "A close-up still life photograph capturing holiday table decor—white pillar candles, evergreen branches, pinecones, and bright red berries—set against a softly blurred garden backdrop. Shot at 115mm with a shallow depth of field, the composition blends natural textures and festive colors into a calm, inviting seasonal mood.",
        artist: "บิง"
    },

    "07": {
        image: "../img/bing/pic/photo4.jpg",
        title: "Seventh Artwork",
        category: "PHOGRAPHY",
        concept: "A wide-angle outdoor photograph capturing a wooden-framed dining pavilion decorated with red ribbons, wreaths, and miniature red barns amidst a lush garden. Shot from a low 23mm perspective under a soft overcast sky, the composition blends structural depth with warm holiday charm.",
        artist: "บิง"
    },

    "08": {
        image: "../img/pond/Photo/photo1.jpg",
        title: "Eighth Artwork",
        category: "PHOGRAPHY",
        concept: "two people resting back-to-back against the same tree trunk on a quiet afternoon. Framed by geometric pathways, deep green grass, and a nostalgic film-inspired tone with a classic date stamp, the image reflects quiet companionship and everyday stillness.",
        artist: "ปอน"
    },

    "09": {
        image: "../img/pond/Photo/photo2.jpg",
        title: "Ninth Artwork",
        category: "PHOGRAPHY",
        concept: "A night photograph contrasting the illuminated spires and roofs of the Grand Palace against a pitch-black sky and passing city traffic. Framed by hanging warm lights in the foreground and a passing tuk-tuk below, the composition captures the quiet dialogue between timeless cultural heritage and modern urban life.",
        artist: "ปอน"
    },

    "10": {
        image: "../img/pond/Photo/photo3.jpg",
        title: "Tenth Artwork",
        category: "PHOGRAPHY",
        concept: "a tree-lined avenue draped in cascading warm fairy lights beneath a vast dark sky. Guided by converging rows of illuminated trees, passing traffic, and a red traffic signal in the foreground, the composition blends festive urban energy with quiet nocturnal depth.",
        artist: "ปอน"
    },

    "11": {
        image: "../img/pond/Photo/photo4.jpg",
        title: "Eleventh Artwork",
        category: "PHOGRAPHY",
        concept: "the illuminated spires, stupas, and traditional roofs of the Grand Palace across a dark, expansive lawn. Framed between a pitch-black sky and silhouetted trees in the foreground, the composition highlights timeless architectural grandeur in tranquil nocturnal stillness.",
        artist: "ปอน"
    },

    "12": {
        image: "../img/per/Photo/photo1.jpg",
        title: "Twelfth Artwork",
        category: "PHOGRAPHY",
        concept: "A dramatic conceptual portrait capturing the tension between ambition and adversity. Lit through atmospheric smoke against deep shadows, a student reaches upward for a red-ribboned diploma while unseen hands pull from the darkness below—symbolizing resilience, pressure, and the determination to overcome obstacles.",
        artist: "ซุปเปอร์"
    },

    "13": {
        image: "../img/per/Photo/photo2.jpg",
        title: "Thirteenth Artwork",
        category: "PHOGRAPHY",
        concept: "A high-shutter action photograph freezing a playful mid-air kick-off between two friends along a bright campus hallway. Framed by glass partitions and softly blurred background activity, the shot captures energetic movement, sharp timing, and lighthearted camaraderie.",
        artist: "ซุปเปอร์"
    },

    "14": {
        image: "../img/per/Photo/photo3.jpg",
        title: "Fourteenth Artwork",
        category: "PHOGRAPHY",
        concept: "A panning photograph capturing a rider pedaling a compact red bicycle across a bright indoor hallway. By tracking the moving subject against a streak-blurred backdrop of colorful walls and boards, the shot conveys speed, playful energy, and crisp motion control.",
        artist: "ซุปเปอร์"
    },

    "15": {
        image: "../img/ham/photo1.png",
        title: "Fifteenth Artwork",
        category: "PHOGRAPHY",
        concept: "A close-up night photograph capturing vibrant magenta blossoms and green buds rising along a vertical stem against a pitch-black background. Crisp illumination highlights delicate petal textures and rich color contrast, turning a quiet botanical detail into a striking focal study.",
        artist: "แฮม"
    }

};

/* ARTIST AVATARS MAPPING */
const artistAvatars = {
    "ชอน": "../img/team/chon.JPG",
    "ตาล": "../img/team/tan.jpg",
    "บิง": "../img/team/bing2.jpg",
    "ปอน": "../img/team/pond.jpg",
    "ซุปเปอร์": "../img/team/per.jpg",
    "แฮม": "../img/team/ham.jpg"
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
    scrollToVeryTop();

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const detailImage = document.getElementById("detail-image");
    if (detailImage) {
        const ids = Object.keys(artworks).sort((a, b) => a.localeCompare(b));
        const currentId = artworks[id] ? id : ids[0];
        const currentIndex = ids.indexOf(currentId);
        const artwork = artworks[currentId];

        detailImage.decoding = "async";
        detailImage.fetchPriority = "high";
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
        const initialPage = parseInt(params.get("page"), 10) || 1;
        let currentPage = 1;

        function cancelPendingImages() {
            gallery.querySelectorAll("img").forEach((img) => {
                if (!img.complete) {
                    img.src = "";
                }
            });
        }

        function renderPage(page, updateUrl = true, shouldScrollTop = false) {
            cancelPendingImages();

            currentPage = Math.max(1, Math.min(page, totalPages));
            const start = (currentPage - 1) * itemsPerPage;
            const end = start + itemsPerPage;
            const pageItems = artworkList.slice(start, end);

            if (updateUrl) {
                const url = new URL(window.location);
                if (currentPage === 1) {
                    url.searchParams.delete("page");
                } else {
                    url.searchParams.set("page", currentPage);
                }
                window.history.replaceState({}, "", url);
            }

            const fragment = document.createDocumentFragment();

            pageItems.forEach(([artId, art], index) => {
                const isTopRow = index < 3;
                const imgLoadingAttr = isTopRow
                    ? 'decoding="async" fetchpriority="high"'
                    : 'loading="lazy" decoding="async"';

                const col = document.createElement("div");
                col.className = "col";
                col.innerHTML = `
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
                `;
                fragment.appendChild(col);
            });

            gallery.replaceChildren(fragment);
            renderControls();

            if (shouldScrollTop) {
                scrollToVeryTop();
            }
        }

        function renderControls() {
            if (totalPages <= 1) {
                pagination.style.display = "none";
                return;
            }
            pagination.style.display = "flex";
            const navFragment = document.createDocumentFragment();

            // ปุ่มลูกศรย้อนกลับ (<)
            const prevBtn = document.createElement("button");
            prevBtn.type = "button";
            prevBtn.className = "page-btn page-arrow";
            prevBtn.innerHTML = "&lsaquo;";
            prevBtn.setAttribute("aria-label", "Previous page");
            prevBtn.disabled = currentPage === 1;
            prevBtn.addEventListener("click", () => {
                if (currentPage > 1) {
                    renderPage(currentPage - 1, true, true);
                }
            });
            navFragment.appendChild(prevBtn);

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
                        renderPage(i, true, true);
                    }
                });
                navFragment.appendChild(pageBtn);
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
                    renderPage(currentPage + 1, true, true);
                }
            });
            navFragment.appendChild(nextBtn);

            pagination.replaceChildren(navFragment);
        }

        renderPage(initialPage, false, false);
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