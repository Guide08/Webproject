/* RANDOM CONTINUOUS GALLERY FOR HOME PAGE */
(() => {
    const ALL_WORKS = [
        // DRAWING
        { type: "image", src: "../img/ชอน/drawing1.png", title: "My First Artwork", category: "DRAWING", artist: "ชอน", href: "../page/drawingdetail.html?id=01" },
        { type: "image", src: "../img/ซันย่า/Drawing/draw2.jpg", title: "Second Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=02" },
        { type: "image", src: "../img/ซันย่า/Drawing/draw3.jpg", title: "Third Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=03" },
        { type: "image", src: "../img/ซันย่า/Drawing/draw4.jpg", title: "Fourth Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=04" },
        { type: "image", src: "../img/ซันย่า/Drawing/draw5.jpg", title: "Fifth Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=05" },
        { type: "image", src: "../img/ซันย่า/Drawing/draw6.jpg", title: "Sixth Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=06" },
        { type: "image", src: "../img/ซันย่า/Drawing/draw7.jpg", title: "Seventh Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=07" },
        { type: "image", src: "../img/ซันย่า/Drawing/draw8.jpg", title: "Eighth Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=08" },
        { type: "image", src: "../img/ตาล/ผลงาน/drawing/Box.jpg", title: "Seventeenth Artwork", category: "DRAWING", artist: "ตาล", href: "../page/drawingdetail.html?id=17" },
        { type: "image", src: "../img/เป้อ/drawing/3D Geometry.jpg", title: "Nineteenth Artwork", category: "DRAWING", artist: "เป้อ", href: "../page/drawingdetail.html?id=19" },
        { type: "image", src: "../img/เมเม่/ผลงาน/draw1.jpg", title: "Twenty-Second Artwork", category: "DRAWING", artist: "เมเม่", href: "../page/drawingdetail.html?id=22" },

        // GRAPHIC
        { type: "image", src: "../img/ชอน/gp1.jpg", title: "My First Artwork", category: "GRAPHIC", artist: "ชอน", href: "../page/graphicdetail.html?id=01" },
        { type: "image", src: "../img/ชอน/gp2.jpg", title: "Second Artwork", category: "GRAPHIC", artist: "ชอน", href: "../page/graphicdetail.html?id=02" },
        { type: "image", src: "../img/ซันย่า/Character/gp2.jpg", title: "Fourth Artwork", category: "GRAPHIC", artist: "ซันย่า", href: "../page/graphicdetail.html?id=04" },
        { type: "image", src: "../img/ตาล/ผลงาน/graphic/gp1.jpg", title: "Sixth Artwork", category: "GRAPHIC", artist: "ตาล", href: "../page/graphicdetail.html?id=06" },
        { type: "image", src: "../img/บิง/รูป/gp1.png", title: "Tenth Artwork", category: "GRAPHIC", artist: "บิง", href: "../page/graphicdetail.html?id=10" },
        { type: "image", src: "../img/ปอน/Graphic/gp1.jpg", title: "Thirteenth Artwork", category: "GRAPHIC", artist: "ปอน", href: "../page/graphicdetail.html?id=13" },
        { type: "image", src: "../img/เป้อ/Graphic/gp1.png", title: "Sixteenth Artwork", category: "GRAPHIC", artist: "เป้อ", href: "../page/graphicdetail.html?id=16" },
        { type: "image", src: "../img/เมเม่/ผลงาน/gp1.png", title: "Twentieth Artwork", category: "GRAPHIC", artist: "เมเม่", href: "../page/graphicdetail.html?id=20" },
        { type: "image", src: "../img/แฮม/gp1.png", title: "Twenty-Fifth Artwork", category: "GRAPHIC", artist: "แฮม", href: "../page/graphicdetail.html?id=25" },

        // PHOTO
        { type: "image", src: "../img/ชอน/photo1.jpg", title: "My First Artwork", category: "PHOTO", artist: "ชอน", href: "../page/photodetail.html?id=01" },
        { type: "image", src: "../img/ตาล/ผลงาน/photo/photo1.jpg", title: "Second Artwork", category: "PHOTO", artist: "ตาล", href: "../page/photodetail.html?id=02" },
        { type: "image", src: "../img/บิง/รูป/photo1.png", title: "Fourth Artwork", category: "PHOTO", artist: "บิง", href: "../page/photodetail.html?id=04" },
        { type: "image", src: "../img/ปอน/Photo/photo1.jpg", title: "Eighth Artwork", category: "PHOTO", artist: "ปอน", href: "../page/photodetail.html?id=08" },
        { type: "image", src: "../img/เป้อ/Photo/photo1.jpg", title: "Twelfth Artwork", category: "PHOTO", artist: "เป้อ", href: "../page/photodetail.html?id=12" },
        { type: "image", src: "../img/แฮม/photo1.png", title: "Fifteenth Artwork", category: "PHOTO", artist: "แฮม", href: "../page/photodetail.html?id=15" },

        // MOTION
        { type: "video", src: "../img/ชอน/motion.mp4", title: "First Motion Work", category: "MOTION", artist: "ชอน", href: "../page/motiondetail.html?id=01" },
        { type: "video", src: "../img/ตาล/ผลงาน/motion/motion1.mp4", title: "Third Motion Work", category: "MOTION", artist: "ตาล", href: "../page/motiondetail.html?id=03" },
        { type: "video", src: "../img/เป้อ/Motion/PINBALL.mp4", title: "Sixth Motion Work", category: "MOTION", artist: "เป้อ", href: "../page/motiondetail.html?id=06" },
        { type: "video", src: "../img/เมเม่/ผลงาน/100_.mp4", title: "Eighth Motion Work", category: "MOTION", artist: "เมเม่", href: "../page/motiondetail.html?id=08" }
    ];

    function shuffleArray(list) {
        const arr = list.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function createCardHTML(item) {
        const mediaHTML = item.type === "video"
            ? `<video src="${item.src}" autoplay muted loop playsinline preload="none" onerror="this.closest('.gallery-box').style.display='none'"></video>`
            : `<img src="${item.src}" alt="${item.title}" decoding="async" onerror="this.closest('.gallery-box').style.display='none'">`;

        return `
            <a href="${item.href}" class="gallery-box" title="${item.title} — ${item.artist}">
                ${mediaHTML}
                <div class="gallery-box-caption">
                    <span>${item.category}</span>
                    <strong>${item.title}</strong>
                </div>
            </a>
        `;
    }

    function renderGallery() {
        const topTrack = document.getElementById("galleryTrackTop");
        const bottomTrack = document.getElementById("galleryTrackBottom");
        if (!topTrack || !bottomTrack || ALL_WORKS.length === 0) return;

        const shuffled = shuffleArray(ALL_WORKS);
        const mid = Math.ceil(shuffled.length / 2);
        const rowTopItems = shuffled.slice(0, mid);
        const rowBottomItems = shuffled.slice(mid);

        topTrack.innerHTML = [...rowTopItems, ...rowTopItems].map(createCardHTML).join("");
        bottomTrack.innerHTML = [...rowBottomItems, ...rowBottomItems].map(createCardHTML).join("");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderGallery);
    } else {
        renderGallery();
    }
})();