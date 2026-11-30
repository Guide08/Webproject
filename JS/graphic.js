/* GRAPHIC DATA */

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
        image: "../img/chon/gp1.jpg",
        title: "First Artwork",
        category: "GRAPHIC",
        concept: 'A minimalist typographic logo uniting overlapping lowercase geometric letterforms into a single cohesive mark. Built with uniform stroke weights, balanced negative space, and stark monochrome contrast, the design explores modern letterform construction and versatile visual identity.',
        artist: "ชอน"
    },

    "02": {
        image: "../img/chon/gp2.jpg",
        title: "Second Artwork",
        category: "GRAPHIC",
        concept: 'A minimalist geometric mark constructed within a symmetrical hexagon, blending sharp angles, bold black shapes, and negative space to form subtle "M" and triangular motifs. Built on high-contrast monochrome balance, the design explores structural clarity and playful figure-ground interplay.',
        artist: "ชอน"
    },

    "03": {
        image: "../img/chon/gp3.jpg",
        title: "Third Artwork",
        category: "GRAPHIC",
        concept: 'A symmetrical geometric mark rendered in crisp white against a pitch-black canvas, blending star-like angles, subtle curved accents, and layered negative space. Built with softened corners and balanced monochrome contrast, the design explores structural harmony and visual intrigue through inverted figure-ground interplay.',
        artist: "ชอน"
    },

    "04": {
        image: "../img/sunya/Character/gp2.jpg",
        title: "Fourth Artwork",
        category: "GRAPHIC",
        concept: 'A stylized character and color palette sheet introducing two expressive illustrated personas, "N\'Dentiste" and "N\'TT," complete with curated HEX color swatches. Pairing playful proportions and distinct outfits with harmonious teal, earthy brown, vibrant orange, and pastel pink palettes, the piece showcases character personality and cohesive color direction.',
        artist: "ซันย่า"
    },

    "05": {
        image: "../img/sunya/Character/gp1.jpg",
        title: "Fifth Artwork",
        category: "GRAPHIC",
        concept: 'A playful digital illustration tracing a three-stage transformation from a cracked black-and-orange patterned shell to a fluffy white creature and a radiant golden-headed form. Set against a muted mauve backdrop with glowing fluid accents, the piece blends whimsical character design with a subtle sense of surreal metamorphosis.',
        artist: "ซันย่า"
    },

    "06": {
        image: "../img/tan/pic/graphic/gp1.jpg",
        title: "FIET 60th Anniversary Logo",
        category: "GRAPHIC",
        concept: 'A modern anniversary wordmark celebrating 60 years of FIET through rounded geometric letterforms and subtle drop-shadow depth. Integrating a dual-circle "60" badge between the "F" and "I" alongside pixelated spark accents, the design pairs vibrant cyan, energetic orange, and balanced slate grey to express innovation and forward-looking spirit.',
        artist: "ตาล"
    },

    "07": {
        image: "../img/tan/pic/graphic/gp2.png",
        title: "Precious Valentines Editorial Poster",
        category: "GRAPHIC",
        concept: 'An editorial-style poster and magazine cover design featuring a halftone-textured monochrome portrait accented with soft-blurred crimson hearts. Combining condensed serif headlines, flowing script lettering, and layered depth between foreground and background elements, the layout evokes timeless romantic elegance and classic print aesthetics.',
        artist: "ตาล"
    },

    "08": {
        image: "../img/tan/pic/graphic/gp3.jpg",
        title: "Alien Mascot Character Sheet",
        category: "GRAPHIC",
        concept: 'A friendly stylized creature character featuring a fluffy white coat, three expressive eyes, and star-tipped antennae against a clean white background. Blending whimsical sci-fi traits with soft slate linework and approachable proportions, the design creates a memorable mascot ready for digital and branding applications.',
        artist: "ตาล"
    },

    "09": {
        image: "../img/tan/pic/graphic/gp4.png",
        title: "CMM PPT Souvenir Packaging Design",
        category: "GRAPHIC",
        concept: 'A vibrant packaging design featuring a tilted lid over a multi-toned box adorned with stacked 3D letter blocks, gears, and playful geometric accents. Blending bold color blocking with modular block imagery, the piece expresses creative assembly, energetic identity, and tangible tactile appeal.',
        artist: "ตาล"
    },

    "10": {
        image: "../img/bing/pic/gp1.png",
        title: "Tenth Artwork",
        category: "GRAPHIC",
        concept: 'A symmetrical digital mandala illustration layering pointed and curved petals outward from a luminous aqua core into teal, blue, violet, and muted slate tones. Set against a soft pastel pink backdrop with fine ornamental detailing, the piece explores radial balance, color harmony, and intricate decorative rhythm.',
        artist: "บิง"
    },

    "11": {
        image: "../img/bing/pic/gp2.png",
        title: "Eleventh Artwork",
        category: "GRAPHIC",
        concept: 'A 3D isometric cutaway visualization presenting a modern multi-zone living space—complete with lounge, kitchen island, workspace, bedroom, and bath—set against a dark charcoal backdrop. Warm interior lighting, wood textures, and city-view windows create a cozy, lived-in atmosphere with clear spatial storytelling.',
        artist: "บิง"
    },

    "12": {
        image: "../img/pond/Graphic/gp1.jpg",
        title: "Twelfth Artwork",
        category: "GRAPHIC",
        concept: 'A sweet pastel illustration pairing a soft peach bear-like character and blank cute expression with playful pink hand-lettered "REVIEW" typography. Framed by delicate heart and flower motifs with gentle blue outlines against white, the piece balances cozy character charm with lighthearted graphic appeal.',
        artist: "ปอน"
    },

    "13": {
        image: "../img/pond/Graphic/gp2.png",
        title: "Thirteenth Artwork",
        category: "GRAPHIC",
        concept: 'A skincare brand logo centered around a glossy, pastel-iridescent 3D heart paired with playful coral-pink lettering and curved "Skincare" typography. Blending soft dewy gradients, expressive type treatments, and delicate accent lines against a clean white backdrop, the mark evokes gentle care, radiance, and youthful charm.',
        artist: "ปอน"
    },

    "14": {
        image: "../img/pond/Graphic/gp3.jpg",
        title: "Fourteenth Artwork",
        category: "GRAPHIC",
        concept: 'A charming pastel illustration featuring a soft peach bear-like character framing a tiny coral heart and hand-lettered "MY LOVE" text with curved arms. Surrounded by playful ribbons, stars, squiggles, and soft yellow accents with gentle blue outlines against white, the piece radiates sweet, lighthearted warmth.',
        artist: "ปอน"
    },

    "15": {
        image: "../img/per/Graphic/gp1.png",
        title: "Fifteenth Artwork",
        category: "GRAPHIC",
        concept: 'A clean anniversary emblem celebrating 60 years of FIET by pairing bold sky-blue numerals, an upward growth arrow, and orange accents with a graduation cap and a dot-matrix forward arrow. Balancing academic heritage with modern geometric clarity and forward momentum, the mark conveys institutional pride and future readiness.',
        artist: "ซุปเปอร์"
    },

    "16": {
        image: "../img/per/Graphic/gp2.jpg",
        title: "Sixteenth Artwork",
        category: "GRAPHIC",
        concept: 'A lively graphic illustration pairing angled, tab-accented "CMM" and "PPT" lettering with a winking yellow chick and stacked cardboard boxes. Blending teal and coral-orange typography, expressive character charm, and crisp ink outlines against a clean white background, the piece delivers an energetic, approachable visual identity.',
        artist: "ซุปเปอร์"
    },

    "17": {
        image: "../img/per/Graphic/gp4.png",
        title: "Seventeenth Artwork",
        category: "GRAPHIC",
        concept: 'A bold poster illustration depicting a cracking circular form and scattered "MIND" lettering beneath a jagged red "FRACTURED" headline against a dark charcoal backdrop. Accented with turquoise drips emerging through the fissures and floating debris, the piece visualizes fragmented thoughts, tension, and raw expressive energy.',
        artist: "ซุปเปอร์"
    },

    "18": {
        image: "../img/per/Graphic/gp5.jpg",
        title: "Eighteenth Artwork",
        category: "GRAPHIC",
        concept: 'A vibrant event poster for Multi Design Space 2026 (5–8 May at LX Building KMUTT), blending geometric pyramids, a ringed planet, and reflective surfaces in a surreal sci-fi landscape. Guided by perspective leading lines and warm-to-cool gradients with KMUTT and CMM branding at top left, the composition evokes imaginative exploration and creative energy.',
        artist: "ซุปเปอร์"
    },

    "19": {
        image: "../img/meme/pic/gp1.png",
        title: "Blessd of me",
        category: "GRAPHIC",
        concept: 'A soft-focus collage poster blending a serene closed-eye portrait, pale pink lotus petals, pearl strands, and ornamental swirls into a luminous high-key composition. Accented with subtle mint and blush tones alongside reflective phrasing, the piece evokes inner calm, self-acceptance, and dreamy ethereal stillness.',
        artist: "เมเม่"
    },

    "20": {
        image: "../img/meme/pic/gp2.png",
        title: "Semi-real girl",
        category: "GRAPHIC",
        concept: 'A cozy digital portrait illustration capturing a young woman with soft mocha hair, a white blossom accent, and expressive eyes holding a bitten slice of toast against a clean white background. Blending feathery brushstrokes with delicate eye detail and warm cream tones, the piece evokes gentle morning calm and lighthearted charm.',
        artist: "เมเม่"
    },

    "21": {
        image: "../img/meme/pic/gp3.png",
        title: "Multi & ppt",
        category: "GRAPHIC",
        concept: 'A playful merchandise graphic showcasing two ceramic mugs and scattered pastel paint-splash elements adorned with flowing "Multi Ppt" script inside a soft glowing heart. Accented with musical notes, tiny bottles, and gentle pink, sky-blue, and butter-yellow tones against white, the design blends cheerful nostalgia with vibrant visual charm.',
        artist: "เมเม่"
    },

    "22": {
        image: "../img/meme/pic/gp4.png",
        title: "Tooth fairy",
        category: "GRAPHIC",
        concept: 'A whimsical 3D character turnaround sheet featuring a tooth-shaped fairy character with pointed ears, expressive eyes, mint-blue wings, a floating halo, and side profile views. Paired with vertical Japanese lettering, sparkle accents, and a soft cream-pastel palette, the design blends playful fantasy with charming 3D character craft.',
        artist: "เมเม่"
    },

    "23": {
        image: "../img/meme/pic/gp5.png",
        title: "Dopamine design",
        category: "GRAPHIC",
        concept: 'A split-panel graphic design pairing playful, mismatched display lettering for "What" on a light checkered grid with layered "We did of work" typography against lavender and star-bordered frames. Accented by a cheeky spiky character, retro blossoms, and bold pop colors, the piece celebrates creative energy and lively editorial experimentation.',
        artist: "เมเม่"
    },

    "24": {
        image: "../img/ham/gp1.png",
        title: "Twenty-Fourth Artwork",
        category: "GRAPHIC",
        concept: 'A full-body character illustration featuring a short-pigtail girl wearing a sprout-topped red "CMM" beanie, cropped dark top, loose blue-grey overshirt, wide slate trousers, and striped socks against a clean white background. Blending soft textured brushstrokes with playful streetwear styling, the piece creates a charming, approachable persona with clear visual identity.',
        artist: "แฮม"
    },

    "25": {
        image: "../img/ham/gp2.png",
        title: "Twenty-Fifth Artwork",
        category: "GRAPHIC",
        concept: 'A logo mark framing bold serif "FIET" lettering between soft mint-green leaves on a pitch-black background, accented with a silver star inside the "F" and a warm orange botanical sprig by the "T." Blending cyan and orange typography with organic leaf curves, the design conveys growth, balance, and natural vitality.',
        artist: "แฮม"
    },

    "26": {
        image: "../img/ham/gp3.png",
        title: "Twenty-Sixth Artwork",
        category: "GRAPHIC",
        concept: 'A symmetrical botanical mandala blending delicate pink blossoms, soft green leaves, warm mustard-amber foliage, and hand-drawn arcs into a four-pointed diamond motif against a clean white background. Grounded by a subtle crimson center and warm earthy-pastel tones, the piece evokes organic harmony and handcrafted charm.',
        artist: "แฮม"
    },

    "27": {
        image: "../img/ham/gp4.png",
        title: "Twenty-Seventh Artwork",
        category: "GRAPHIC",
        concept: 'A circular monochrome emblem pairing a central crescent moon, stars, and delicate light rays with curved "XHAMOX" and "hamm.geee" serif typography within layered white rings. Framed by subtle cloud silhouettes and celestial accents on a deep black ground, the design blends mysterious night-sky symbolism with bold badge identity.',
        artist: "แฮม"
    },

    "28": {
        image: "../img/ham/gp5.png",
        title: "Distorted Artwork",
        category: "GRAPHIC",
        concept: 'A surreal character illustration centered within a soft radial glow against a dark ground, pairing a long-haired figure with a spiral-centered burgundy star-like form over the face and "Why!" lettered along the arm. Swirling motion lines, floating eyes, stars, and muted slate tones create an intense, introspective mood with bold graphic contrast.',
        artist: "แฮม"
    }

};

/* ARTIST AVATARS MAPPING */
const artistAvatars = {
    "ชอน": "../img/team/chon.JPG",
    "ซันย่า": "../img/team/sunya1.jpg",
    "ตาล": "../img/team/tan.jpg",
    "บิง": "../img/team/bing2.jpg",
    "ปอน": "../img/team/pond.jpg",
    "ซุปเปอร์": "../img/team/per.jpg",
    "เมเม่": "../img/team/meme.jpg",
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

    const gallery = document.getElementById("graphicGallery");
    const pagination = document.getElementById("graphicPagination");

    if (gallery && pagination) {
        const artworkList = Object.entries(artworks).sort((a, b) => a[0].localeCompare(b[0]));
        const itemsPerPage = 9;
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
                    <a href="graphicdetail.html?id=${artId}" class="graphic-card">
                        <div class="graphic-image">
                            <img src="${art.image}" alt="${art.title}" ${imgLoadingAttr}>
                            <span>${art.category}</span>
                        </div>
                        <h2>${art.title}</h2>
                        <div class="graphic-tags">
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
        el.setAttribute("href", `graphicdetail.html?id=${targetId}`);
        el.removeAttribute("aria-disabled");
        el.classList.remove("is-disabled");
        el.onclick = null;
    }
}