(() => {
    const DISCIPLINE_ITEMS = {
        drawing: [
            { type: "image", src: "../img/ชอน/drawing1.png", title: "My First Artwork", artist: "ชอน", href: "../page/drawingdetail.html?id=01" },
            { type: "image", src: "../img/ซันย่า/Drawing/draw2.jpg", title: "Second Artwork", artist: "ซันย่า", href: "../page/drawingdetail.html?id=02" },
            { type: "image", src: "../img/ตาล/ผลงาน/drawing/Box.jpg", title: "Seventeenth Artwork", artist: "ตาล", href: "../page/drawingdetail.html?id=17" },
            { type: "image", src: "../img/เป้อ/drawing/3D Geometry.jpg", title: "Nineteenth Artwork", artist: "เป้อ", href: "../page/drawingdetail.html?id=19" }
        ],
        graphic: [
            { type: "image", src: "../img/ชอน/gp1.jpg", title: "My First Artwork", artist: "ชอน", href: "../page/graphicdetail.html?id=01" },
            { type: "image", src: "../img/ซันย่า/Character/gp2.jpg", title: "Fourth Artwork", artist: "ซันย่า", href: "../page/graphicdetail.html?id=04" },
            { type: "image", src: "../img/ตาล/ผลงาน/graphic/gp1.jpg", title: "Sixth Artwork", artist: "ตาล", href: "../page/graphicdetail.html?id=06" },
            { type: "image", src: "../img/บิง/รูป/gp1.png", title: "Tenth Artwork", artist: "บิง", href: "../page/graphicdetail.html?id=10" }
        ],
        motion: [
            { type: "video", src: "../img/ชอน/motion.mp4", title: "First Motion Work", artist: "ชอน", href: "../page/motiondetail.html?id=01" },
            { type: "video", src: "../img/ตาล/ผลงาน/motion/motion1.mp4", title: "Third Motion Work", artist: "ตาล", href: "../page/motiondetail.html?id=03" },
            { type: "video", src: "../img/เป้อ/Motion/PINBALL.mp4", title: "Sixth Motion Work", artist: "เป้อ", href: "../page/motiondetail.html?id=06" },
            { type: "video", src: "../img/เมเม่/ผลงาน/100_.mp4", title: "Eighth Motion Work", artist: "เมเม่", href: "../page/motiondetail.html?id=08" }
        ],
        photo: [
            { type: "image", src: "../img/ชอน/photo1.jpg", title: "My First Artwork", artist: "ชอน", href: "../page/photodetail.html?id=01" },
            { type: "image", src: "../img/ตาล/ผลงาน/photo/photo1.jpg", title: "Second Artwork", artist: "ตาล", href: "../page/photodetail.html?id=02" },
            { type: "image", src: "../img/บิง/รูป/photo1.png", title: "Fourth Artwork", artist: "บิง", href: "../page/photodetail.html?id=04" },
            { type: "image", src: "../img/ปอน/Photo/photo1.jpg", title: "Eighth Artwork", artist: "ปอน", href: "../page/photodetail.html?id=08" }
        ]
    };

    function detectDisciplineKey(popupTitleEl) {
        const raw = (popupTitleEl?.textContent || "").trim().toLowerCase();
        if (raw.includes("graphic")) return "graphic";
        if (raw.includes("motion")) return "motion";
        if (raw.includes("photo")) return "photo";
        return "drawing";
    }

    function renderDisciplineGrid() {
        const popupTitle = document.getElementById("popupTitle");
        const popupGrid = document.getElementById("popupGrid");
        if (!popupTitle || !popupGrid) return;

        const key = detectDisciplineKey(popupTitle);
        const items = DISCIPLINE_ITEMS[key] || DISCIPLINE_ITEMS.drawing;

        popupGrid.innerHTML = items.map((item) => {
            const mediaHTML = item.type === "video"
                ? `<video src="${item.src}" autoplay muted loop playsinline preload="metadata" onerror="this.style.display='none'"></video>`
                : `<img src="${item.src}" alt="${item.title}" decoding="async" onerror="this.style.display='none'">`;

            return `
                <a href="${item.href}" class="discipline-work-slot" title="${item.title} — ${item.artist}">
                    ${mediaHTML}
                    <span class="discipline-slot-label">${item.title} · ${item.artist}</span>
                </a>
            `;
        }).join("");
    }

    document.addEventListener("DOMContentLoaded", () => {
        renderDisciplineGrid();

        const popupTitle = document.getElementById("popupTitle");
        const wheel = document.querySelector(".disciplines-wheel");

        if (popupTitle) {
            const observer = new MutationObserver(renderDisciplineGrid);
            observer.observe(popupTitle, { childList: true, characterData: true, subtree: true });
        }

        if (wheel) {
            wheel.addEventListener("click", () => {
                setTimeout(renderDisciplineGrid, 40);
            });
        }
    });
})();