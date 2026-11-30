(() => {
    const ALL_WORKS = [
        // DRAWING
        { type: "image", src: "../img/chon/drawing1.png", title: "My First Artwork", category: "DRAWING", artist: "ชอน", href: "../page/drawingdetail.html?id=01" },
        { type: "image", src: "../img/sunya/Drawing/draw2.jpg", title: "Second Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=02" },
        { type: "image", src: "../img/sunya/Drawing/draw3.jpg", title: "Third Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=03" },
        { type: "image", src: "../img/sunya/Drawing/draw4.jpg", title: "Fourth Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=04" },
        { type: "image", src: "../img/sunya/Drawing/draw5.jpg", title: "Fifth Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=05" },
        { type: "image", src: "../img/sunya/Drawing/draw6.jpg", title: "Sixth Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=06" },
        { type: "image", src: "../img/sunya/Drawing/draw7.jpg", title: "Seventh Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=07" },
        { type: "image", src: "../img/sunya/Drawing/draw8.jpg", title: "Eighth Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=08" },
        { type: "image", src: "../img/tan/pic/drawing/Box.jpg", title: "Seventeenth Artwork", category: "DRAWING", artist: "ตาล", href: "../page/drawingdetail.html?id=17" },
        { type: "image", src: "../img/per/Drawing/3DGeometry.jpg", title: "Nineteenth Artwork", category: "DRAWING", artist: "ซุปเปอร์", href: "../page/drawingdetail.html?id=19" },
        { type: "image", src: "../img/meme/pic/draw1.jpg", title: "Twenty-Second Artwork", category: "DRAWING", artist: "เมเม่", href: "../page/drawingdetail.html?id=22" },

        // GRAPHIC
        { type: "image", src: "../img/chon/gp1.jpg", title: "My First Artwork", category: "GRAPHIC", artist: "ชอน", href: "../page/graphicdetail.html?id=01" },
        { type: "image", src: "../img/chon/gp2.jpg", title: "Second Artwork", category: "GRAPHIC", artist: "ชอน", href: "../page/graphicdetail.html?id=02" },
        { type: "image", src: "../img/sunya/Character/gp2.jpg", title: "Fourth Artwork", category: "GRAPHIC", artist: "ซันย่า", href: "../page/graphicdetail.html?id=04" },
        { type: "image", src: "../img/tan/pic/graphic/gp1.jpg", title: "Sixth Artwork", category: "GRAPHIC", artist: "ตาล", href: "../page/graphicdetail.html?id=06" },
        { type: "image", src: "../img/bing/pic/gp1.png", title: "Tenth Artwork", category: "GRAPHIC", artist: "บิง", href: "../page/graphicdetail.html?id=10" },
        { type: "image", src: "../img/pond/Graphic/gp1.jpg", title: "Thirteenth Artwork", category: "GRAPHIC", artist: "ปอน", href: "../page/graphicdetail.html?id=13" },
        { type: "image", src: "../img/per/Graphic/gp1.png", title: "Sixteenth Artwork", category: "GRAPHIC", artist: "ซุปเปอร์", href: "../page/graphicdetail.html?id=16" },
        { type: "image", src: "../img/meme/pic/gp1.png", title: "Twentieth Artwork", category: "GRAPHIC", artist: "เมเม่", href: "../page/graphicdetail.html?id=20" },
        { type: "image", src: "../img/ham/gp1.png", title: "Twenty-Fifth Artwork", category: "GRAPHIC", artist: "แฮม", href: "../page/graphicdetail.html?id=25" },

        // PHOTO
        { type: "image", src: "../img/chon/photo1.jpg", title: "My First Artwork", category: "PHOTO", artist: "ชอน", href: "../page/photodetail.html?id=01" },
        { type: "image", src: "../img/tan/pic/photo/photo1.jpg", title: "Second Artwork", category: "PHOTO", artist: "ตาล", href: "../page/photodetail.html?id=02" },
        { type: "image", src: "../img/bing/pic/photo1.png", title: "Fourth Artwork", category: "PHOTO", artist: "บิง", href: "../page/photodetail.html?id=04" },
        { type: "image", src: "../img/pond/Photo/photo1.jpg", title: "Eighth Artwork", category: "PHOTO", artist: "ปอน", href: "../page/photodetail.html?id=08" },
        { type: "image", src: "../img/per/Photo/photo1.jpg", title: "Twelfth Artwork", category: "PHOTO", artist: "ซุปเปอร์", href: "../page/photodetail.html?id=12" },
        { type: "image", src: "../img/ham/photo1.png", title: "Fifteenth Artwork", category: "PHOTO", artist: "แฮม", href: "../page/photodetail.html?id=15" },

        // MOTION (ไม่ autoplay/preload พร้อมกันตอนเปิดเว็บเพื่อลด bandwidth และ CPU)
        { type: "video", src: "../img/chon/motion.mp4", title: "First Motion Work", category: "MOTION", artist: "ชอน", href: "../page/motiondetail.html?id=01" },
        { type: "video", src: "../img/tan/pic/motion/motion1.mp4", title: "Third Motion Work", category: "MOTION", artist: "ตาล", href: "../page/motiondetail.html?id=03" },
        { type: "video", src: "../img/per/Motion/PINBALL.mp4", title: "Sixth Motion Work", category: "MOTION", artist: "ซุปเปอร์", href: "../page/motiondetail.html?id=06" },
        { type: "video", src: "../img/meme/pic/100_.mp4", title: "Eighth Motion Work", category: "MOTION", artist: "เมเม่", href: "../page/motiondetail.html?id=08" }
    ];

    function shuffleArray(list) {
        const arr = list.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function createCardHTML(item, idx) {
        const loadingAttr = idx < 4 ? 'loading="eager"' : 'loading="lazy"';
        const mediaHTML = item.type === "video"
            ? `<video src="${item.src}" muted loop playsinline preload="none" onerror="this.closest('.gallery-box').style.display='none'"></video>`
            : `<img src="${item.src}" alt="${item.title}" width="400" height="250" ${loadingAttr} decoding="async" onerror="this.closest('.gallery-box').style.display='none'">`;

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

    function observeVideos() {
        const videos = document.querySelectorAll(".gallery-box video");
        if (!videos.length || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const vid = entry.target;
                if (entry.isIntersecting) {
                    if (vid.preload === "none") vid.preload = "metadata";
                    vid.play().catch(() => {});
                } else {
                    vid.pause();
                }
            });
        }, { rootMargin: "120px" });

        videos.forEach((v) => observer.observe(v));
    }

    function renderGallery() {
        const topTrack = document.getElementById("galleryTrackTop");
        const bottomTrack = document.getElementById("galleryTrackBottom");
        if (!topTrack || !bottomTrack || ALL_WORKS.length === 0) return;

        const shuffled = shuffleArray(ALL_WORKS);
        const mid = Math.ceil(shuffled.length / 2);
        const rowTopItems = shuffled.slice(0, mid);
        const rowBottomItems = shuffled.slice(mid);

        topTrack.innerHTML = [...rowTopItems, ...rowTopItems].map((item, i) => createCardHTML(item, i)).join("");
        bottomTrack.innerHTML = [...rowBottomItems, ...rowBottomItems].map((item, i) => createCardHTML(item, i + 4)).join("");
        observeVideos();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderGallery);
    } else {
        renderGallery();
    }
})();