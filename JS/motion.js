/* MOTION DATA */

const artworks = {

    "01": {
        video: "../img/chon/motion.mp4",
        poster: "",
        title: "First Motion Work",
        category: "MOTION",
        concept: "A nine-second motion graphic piece introducing \"SPACE 2026 MULTI DESIGN SPACE BY CMM\" through cosmic visuals, glowing stars, and bold kinetic typography. Framed in a striking horizontal band across a dark canvas, the animation blends space-inspired imagery with vibrant violet tones to highlight creative energy and multimedia identity.",
        artist: "ชอน"
    },

    "02": {
        video: "../img/tong/motion.mp4",
        poster: "",
        title: "Second Motion Work",
        category: "MOTION",
        concept: "A vertical abstract motion graphic piece featuring vibrant neon stars, bursts, and curving dashed paths set against a pitch-black background. Driven by playful geometry and high-contrast color energy, the animation explores rhythmic movement, visual flow, and dynamic 2D timing.",
        artist: "ตอง"
    },

    "03": {
        video: "../img/tan/pic/motion/motion1.mp4",
        poster: "",
        title: " Geometric Loop Motion Graphic",
        category: "MOTION",
        concept: "A five-second grid-based motion graphic dividing the screen into six colorful panels of expressive geometric shapes. Using soft drop shadows for a layered paper-cut feel and bold color blocking across pastel and vibrant tones, the animation explores synchronized movement, rhythm, and playful visual storytelling.",
        artist: "ตาล"
    },

    "04": {
        video: "../img/tan/pic/motion/motion2.mp4",
        poster: "",
        title: "Multiple Visions (Building Projection Mapping)",
        category: "MOTION",
        concept: "A twenty-second horizontal motion graphic piece following a glowing shooting star and a retro-inspired rocket across a starlit sky toward the title \"MULTIPLE VISIONS.\" Framed in a wide cinematic band against deep black, the animation blends playful cosmic imagery, directional momentum, and sleek typography to celebrate diverse creative perspectives.",
        artist: "ตาล"
    },

    "05": {
        video: "../img/pond/Motion/pond_sun.mp4",
        poster: "",
        title: "Fifth Motion Work",
        category: "MOTION",
        concept: "A twenty-second horizontal motion graphic piece capturing a dynamic transition from a banded planet and bold kinetic lettering into a blazing golden-orange glow and deep violet starfield. Framed in a wide horizontal band against pitch black, the animation pairs contrasting cosmic temperatures with layered particles and fluid motion.",
        artist: "ปอน"
    },

    "06": {
        video: "../img/per/Motion/PINBALL.mp4",
        poster: "",
        title: "Sixth Motion Work",
        category: "MOTION",
        concept: "A vertical motion graphic piece inspired by classic arcade pinball and futuristic circuit boards. Set against a deep indigo backdrop framed by glowing circuit lines, vibrant neon bumpers, flippers, and a bouncing green ball explore lively physics, rhythmic motion, and playful retro-futuristic energy.",
        artist: "ซุปเปอร์"
    },

    "07": {
        video: "../img/per/Motion/CARTOON.mp4",
        poster: "",
        title: "Seventh Motion Work",
        category: "MOTION",
        concept: "A 59-second 2D narrative animation following a beret-wearing stick-figure cyclist pedaling a red bicycle up a winding road framed by layered green hills, bare trees, and a softly glowing sun. Combining perspective scaling, cast shadows, and minimalist character motion, the piece evokes quiet perseverance and the charm of everyday journeys.",
        artist: "ซุปเปอร์"
    },

    "08": {
        video: "../img/meme/pic/100_.mp4",
        poster: "",
        title: "Eighth Motion Work",
        category: "MOTION",
        concept: "A forty-second horizontal motion graphic piece showcasing the title \"MULTI DESIGN SPACE 2026\" in sleek, metallic sci-fi typography. Framed in a wide horizontal band against pitch black, the animation blends swirling cosmic mist, glowing orbs, and sparkling particles across a vibrant violet-and-blue space backdrop to celebrate futuristic multimedia design.",
        artist: "เมเม่"
    },

    "09": {
        video: "../img/meme/pic/ตอง_เม่.mp4",
        poster: "",
        title: "Ninth Motion Work",
        category: "MOTION",
        concept: "A twenty-second horizontal motion graphic piece pairing a flying saucer in an emerald-teal starfield with a glowing futuristic \"SEARCHING\" HUD panel featuring the CMM Applied Computer Science Multimedia emblem. Framed in a wide horizontal band against pitch black, the animation blends sci-fi interface design, spatial exploration, and digital brand identity.",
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