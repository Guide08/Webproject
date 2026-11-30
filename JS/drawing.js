/* DRAWING DATA */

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
        image: "../img/chon/drawing1.png",
        title: "First Artwork",
        category: "DRAWING",
        concept: "A playful chibi persona capturing the exact moment an idea strikes. Blending quirky expressions, bold lime-green highlights, and subtle starry textures against a soft pastel backdrop, this piece represents curiosity, humor, and the exciting start of a creative journey.",
        artist: "ชอน"
    },

    "02": {
        image: "../img/sunya/Drawing/draw2.jpg",
        title: "Second Artwork",
        category: "DRAWING",
        concept: "A vibrant mural illustration depicting the seamless coexistence of modern transit and green spaces. Featuring elevated trains, lush pathways, and joyful community members under a bright sky, this piece envisions a sustainable, connected, and livable city for everyone.",
        artist: "ซันย่า"
    },

    "03": {
        image: "../img/sunya/Drawing/draw3.jpg",
        title: "Third Artwork",
        category: "DRAWING",
        concept: "A foundational still life drawing exploring the interplay of light, shadow, and volume across basic geometric forms—a sphere, cube, and cone. Through careful pencil shading and tonal contrast, this study transforms flat shapes into three-dimensional structures, reflecting a strong commitment to core artistic fundamentals.",
        artist: "ซันย่า"
    },

    "04": {
        image: "../img/sunya/Drawing/draw4.jpg",
        title: "Fourth Artwork",
        category: "DRAWING",
        concept: "An observational still life drawing capturing the form, texture, and tonal contrast of an everyday canned item. Through controlled pencil shading, subtle metallic highlights, and bold value contrasts, this piece transforms a familiar household object into a detailed study of realism and perspective.",
        artist: "ซันย่า"
    },

    "05": {
        image: "../img/sunya/Drawing/draw5.jpg",
        title: "Fifth Artwork",
        category: "DRAWING",
        concept: "A still life pencil drawing exploring natural curves, overlapping shapes, and contrasting textures through a bunch of bananas and grapes. By carefully rendering smooth tonal gradients alongside crisp highlights on each grape, this study captures the weight, depth, and organic beauty of natural subjects.",
        artist: "ซันย่า"
    },

    "06": {
        image: "../img/sunya/Drawing/draw6.jpg",
        title: "Sixth Artwork",
        category: "DRAWING",
        concept: "A still life drawing examining the complex folds, sharp creases, and shifting light planes of draped material covering a container. By contrasting crisp highlights along the edges with deep shadows inside the recesses, this study captures structural tension, depth, and realistic surface texture.",
        artist: "ซันย่า"
    },

    "07": {
        image: "../img/sunya/Drawing/draw7.jpg",
        title: "Seventh Artwork",
        category: "DRAWING",
        concept: "A color theory study exploring how different color palettes transform the mood of a single hibiscus pattern. By contrasting the bold, energetic primary colors in the upper panel with the earthy, harmonious secondary tones below, this piece demonstrates a strong understanding of color relationships and visual storytelling.",
        artist: "ซันย่า"
    },

    "08": {
        image: "../img/sunya/Drawing/draw8.jpg",
        title: "Eighth Artwork",
        category: "DRAWING",
        concept: "A color and illustration study translating a real hibiscus scene into a curated palette and simplified botanical artwork. By sampling hues from natural light and foliage into a cohesive swatch bar, this piece bridges realistic observation with clean, stylized visual expression.",
        artist: "ซันย่า"
    },

    "09": {
        image: "../img/sunya/Drawing/draw9.jpg",
        title: "Ninth Artwork",
        category: "DRAWING",
        concept: "A conceptual cartoon illustration highlighting the hidden dangers of using a smartphone near active roads. Pairing expressive character reactions, bold comic linework, and vivid contrasting colors, the piece turns a familiar everyday habit into a sharp visual wake-up call.",
        artist: "ซันย่า"
    },

    "10": {
        image: "../img/sunya/Drawing/draw10.jpg",
        title: "Tenth Artwork",
        category: "DRAWING",
        concept: "A foundational twelve-part color wheel study mapping primary, secondary, and tertiary hues in a balanced circular layout. Through deliberate color mixing and clear labeling, this piece highlights an understanding of color progression, harmony, and visual order.",
        artist: "ซันย่า"
    },

    "11": {
        image: "../img/sunya/Drawing/draw11.jpg",
        title: "Eleventh Artwork",
        category: "DRAWING",
        concept: "A whimsical night illustration capturing a sleepy character resting on a glowing crescent moon alongside little companions and stars. Layered clouds, deep cool tones, and warm golden accents come together to evoke calm, comfort, and peaceful imagination.",
        artist: "ซันย่า"
    },

    "12": {
        image: "../img/sunya/Drawing/draw12.jpg",
        title: "Twelfth Artwork",
        category: "DRAWING",
        concept: "A monochromatic study exploring value progression and geometric rhythm within a single blue hue. By layering tonal frames around intersecting triangles and rectangular planes, this piece creates depth, balance, and visual movement through subtle shifts in tone.",
        artist: "ซันย่า"
    },

    "13": {
        image: "../img/sunya/Drawing/draw13.jpg",
        title: "Thirteenth Artwork",
        category: "DRAWING",
        concept: "A playful character illustration capturing everyday quirks, music, and food cravings through a cow-hooded orange cat. Surrounded by starry purple tones, floating notes, and snack thoughts, this piece blends humor, charm, and lively daily storytelling.",
        artist: "ซันย่า"
    },

    "14": {
        image: "../img/sunya/Drawing/draw14.jpg",
        title: "Fourteenth Artwork",
        category: "DRAWING",
        concept: "A whimsical mixed-media illustration depicting tiny caterpillar-like characters resting peacefully among vibrant leaves and delicate blooms. Combining layered painting with paper collage elements against intricate dark-green botanical patterns, this piece evokes warmth, growth, and imaginative storytelling.",
        artist: "ซันย่า"
    },

    "15": {
        image: "../img/sunya/Drawing/draw15.jpg",
        title: "Fifteenth Artwork",
        category: "DRAWING",
        concept: "A digital painting exercise translating ten distinct real-world objects and materials onto uniform cylindrical forms. By adapting varied surface textures, highlights, and shadows onto consistent structures, this study demonstrates strong observational skills, material rendering, and creative form adaptation.",
        artist: "ซันย่า"
    },

    "16": {
        image: "../img/sunya/Drawing/drawpic.jpg",
        title: "Sixteenth Artwork",
        category: "DRAWING",
        concept: "A playful group character illustration celebrating individuality, friendship, and shared joy. Using expressive hand-drawn linework and warm crayon-like textures, each pose and outfit captures a distinct personality while coming together as a lively, cohesive whole.",
        artist: "ซันย่า"
    },

    "17": {
        image: "../img/tan/pic/drawing/Box.jpg",
        title: "Paper box and lid",
        category: "DRAWING",
        concept: "A still life pencil drawing exploring box perspective, spatial balance, and bold value contrast between a shaded container and a tilted lid. Accompanied by a quick structural thumbnail sketch, this study highlights foundational drafting and light-and-shadow control.",
        artist: "ตาล"
    },

    "18": {
        image: "../img/tan/pic/drawing/Plate_Glass_Fork.jpg",
        title: "Tableware",
        category: "DRAWING",
        concept: "A minimalist still life drawing capturing a mug, fork, and dish arranged with calm balance and generous negative space. Subtle pencil shading, gentle tonal transitions, and soft cast shadows highlight everyday forms with quiet clarity.",
        artist: "ตาล"
    },

    "19": {
        image: "../img/per/Drawing/3DGeometry.jpg",
        title: "Nineteenth Artwork",
        category: "DRAWING",
        concept: "A foundational still life drawing arranging a sphere, cube, cylinder, and cone across balanced spatial depth. Guided by a small layout thumbnail and directional pencil shading, this study highlights form clarity, tonal transitions, and grounded perspective.",
        artist: "ซุปเปอร์"
    },

    "20": {
        image: "../img/per/Drawing/HousePerspective.jpg",
        title: "Twentieth Artwork",
        category: "DRAWING",
        concept: "A two-point perspective pencil drawing capturing a two-story house with a wrap-around porch set against a calm, open landscape. Clean structural lines, subtle roof shading, and distant hills come together to convey depth, balance, and quiet spatial clarity.",
        artist: "ซุปเปอร์"
    },

    "21": {
        image: "../img/per/Drawing/Leaf.jpg",
        title: "Twenty-First Artwork",
        category: "DRAWING",
        concept: "A botanical pencil study pairing a richly shaded single leaf with a graceful, upward-curving stem and foliage. Balancing bold tonal contrast on the left with delicate organic movement on the right, this piece captures quiet growth and natural form.",
        artist: "ซุปเปอร์"
    },

    "22": {
        image: "../img/meme/pic/draw1.jpg",
        title: "Geometric shapes",
        category: "DRAWING",
        concept: "A gentle geometric still life study layering a cube, cylinder, sphere, and cone into a balanced spatial composition. Soft pencil shading and subtle tonal transitions emphasize volume, overlapping depth, and quiet form clarity.",
        artist: "เมเม่"
    },

    "23": {
        image: "../img/meme/pic/draw2.jpg",
        title: "Painting real",
        category: "DRAWING",
        concept: "A still life painting bringing together fruits, vegetables, a glossy dark bottle, and a white pyramid over draped green cloth on toned paper. Balanced highlights, rich textures, and clear spatial relationships unite varied forms into a cohesive composition.",
        artist: "เมเม่"
    }

};

/* ARTIST AVATARS MAPPING */
const artistAvatars = {
    "ชอน": "../img/team/chon.JPG",
    "ซันย่า": "../img/team/sunya1.jpg",
    "ตาล": "../img/team/tan.jpg",
    "ซุปเปอร์": "../img/team/per.jpg",
    "เมเม่": "../img/team/meme.jpg"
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
    scrollToVeryTop();

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    // 1. หน้า detail (drawingdetail.html)
    const detailImage = document.getElementById("detail-image");
    if (detailImage) {
        const ids = Object.keys(artworks).sort((a, b) => a.localeCompare(b));
        const currentId = artworks[id] ? id : ids[0];
        const currentIndex = ids.indexOf(currentId);
        const artwork = artworks[currentId];

        detailImage.decoding = "async";
        detailImage.fetchPriority = "high";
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
        el.onclick = (e) => e.preventDefault();
    } else {
        el.setAttribute("href", `drawingdetail.html?id=${targetId}`);
        el.removeAttribute("aria-disabled");
        el.classList.remove("is-disabled");
        el.onclick = null;
    }
}