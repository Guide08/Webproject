(() => {
    // 1. SEARCH
    const SEARCH_ITEMS = [
        { title: "Home", category: "Page", url: "main.html", keywords: "home หน้าแรก หลัก" },
        { title: "Work", category: "Page", url: "../page/Work.html", keywords: "work ผลงาน ทั้งหมด" },
        { title: "Team", category: "Page", url: "../page/Team.html", keywords: "team ทีม สมาชิก" },
        { title: "Contact", category: "Page", url: "../page/Contact.html", keywords: "contact ติดต่อ อีเมล" },
        { title: "Drawing Design", category: "Discipline", url: "../page/drawing.html", keywords: "drawing วาดรูป illustration character" },
        { title: "Graphic Design", category: "Discipline", url: "../page/graphic.html", keywords: "graphic กราฟิก branding logo" },
        { title: "Motion Design", category: "Discipline", url: "../page/motion.html", keywords: "motion โมชัน animation video คลิป" },
        { title: "Photo Design", category: "Discipline", url: "../page/photo.html", keywords: "photo ถ่ายภาพ photography" }
    ];

    function initSearch() {
        const widget = document.getElementById("searchWidget");
        const input = document.getElementById("siteSearchInput");
        const triggerBtn = document.getElementById("searchTriggerBtn");
        const resultsBox = document.getElementById("searchResults");
        if (!widget || !input || !resultsBox) return;

        function openResults(html) {
            resultsBox.innerHTML = html;
            resultsBox.hidden = false;
            requestAnimationFrame(() => resultsBox.classList.add("is-open"));
        }

        function closeResults() {
            resultsBox.classList.remove("is-open");
            window.setTimeout(() => {
                if (!resultsBox.classList.contains("is-open")) resultsBox.hidden = true;
            }, 200);
        }

        function filterItems(query) {
            const q = query.trim().toLowerCase();
            if (!q) {
                closeResults();
                return [];
            }
            const matches = SEARCH_ITEMS.filter((item) =>
                item.title.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q) ||
                item.keywords.toLowerCase().includes(q)
            );
            if (matches.length === 0) {
                openResults(`<div class="search-empty">ไม่พบรายการที่ตรงกับ "${query.trim()}"</div>`);
            } else {
                openResults(
                    matches.map((item) => `
                        <a href="${item.url}" class="search-result-item">
                            <span class="search-result-title">${item.title}</span>
                            <span class="search-result-meta">${item.category}</span>
                        </a>
                    `).join("")
                );
            }
            return matches;
        }

        input.addEventListener("input", () => {
            widget.classList.toggle("is-expanded", input.value.length > 0);
            filterItems(input.value);
        });

        input.addEventListener("focus", () => {
            widget.classList.add("is-expanded");
            if (input.value.trim()) filterItems(input.value);
        });

        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                const matches = filterItems(input.value);
                if (matches.length > 0) window.location.href = matches[0].url;
            } else if (e.key === "Escape") {
                input.value = "";
                widget.classList.remove("is-expanded");
                closeResults();
                input.blur();
            }
        });

        if (triggerBtn) {
            triggerBtn.addEventListener("click", () => {
                widget.classList.add("is-expanded");
                input.focus();
                if (input.value.trim()) {
                    const matches = filterItems(input.value);
                    if (matches.length > 0) window.location.href = matches[0].url;
                }
            });
        }

        document.addEventListener("click", (e) => {
            if (!widget.contains(e.target)) {
                if (!input.value.trim()) widget.classList.remove("is-expanded");
                closeResults();
            }
        });
    }

    // 2. MOBILE MENU
    function initMobileMenu() {
        const hamburgerBtn = document.getElementById("hamburgerBtn");
        const mobileMenu = document.getElementById("mobileMenu");
        if (!hamburgerBtn || !mobileMenu) return;

        hamburgerBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("active");
        });

        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => mobileMenu.classList.remove("active"));
        });
    }

    // 3. GALLERY (ลดจำนวนรายการให้เบาลง แถวละ 6 รายการ)
    const SELECTED_WORKS = [
        { type: "image", src: "../img/chon/drawing1.png", title: "My First Artwork", category: "DRAWING", artist: "ชอน", href: "../page/drawingdetail.html?id=01" },
        { type: "image", src: "../img/sunya/Drawing/draw2.jpg", title: "Second Artwork", category: "DRAWING", artist: "ซันย่า", href: "../page/drawingdetail.html?id=02" },
        { type: "image", src: "../img/chon/gp1.jpg", title: "Graphic First Work", category: "GRAPHIC", artist: "ชอน", href: "../page/graphicdetail.html?id=01" },
        { type: "image", src: "../img/tan/pic/graphic/gp1.jpg", title: "Sixth Artwork", category: "GRAPHIC", artist: "ตาล", href: "../page/graphicdetail.html?id=06" },
        { type: "image", src: "../img/chon/photo1.jpg", title: "Photo First Work", category: "PHOTO", artist: "ชอน", href: "../page/photodetail.html?id=01" },
        { type: "image", src: "../img/tan/pic/photo/photo1.jpg", title: "Second Photo Work", category: "PHOTO", artist: "ตาล", href: "../page/photodetail.html?id=02" },

        { type: "image", src: "../img/bing/pic/gp1.png", title: "Tenth Artwork", category: "GRAPHIC", artist: "บิง", href: "../page/graphicdetail.html?id=10" },
        { type: "image", src: "../img/bing/pic/photo1.png", title: "Fourth Photo Work", category: "PHOTO", artist: "บิง", href: "../page/photodetail.html?id=04" },
        { type: "image", src: "../img/per/Drawing/3DGeometry.jpg", title: "Nineteenth Artwork", category: "DRAWING", artist: "ซุปเปอร์", href: "../page/drawingdetail.html?id=19" },
        { type: "image", src: "../img/meme/pic/draw1.jpg", title: "Twenty-Second Artwork", category: "DRAWING", artist: "เมเม่", href: "../page/drawingdetail.html?id=22" },
        { type: "video", src: "../img/chon/motion.mp4", title: "First Motion Work", category: "MOTION", artist: "ชอน", href: "../page/motiondetail.html?id=01" },
        { type: "video", src: "../img/tan/pic/motion/motion1.mp4", title: "Third Motion Work", category: "MOTION", artist: "ตาล", href: "../page/motiondetail.html?id=03" }
    ];

    function observeMedia() {
        const videos = document.querySelectorAll("video[data-lazy-video]");
        if (!videos.length || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const vid = entry.target;
                if (entry.isIntersecting) {
                    if (!vid.src && vid.dataset.src) {
                        vid.src = vid.dataset.src;
                        vid.load();
                    }
                    vid.play().catch(() => {});
                } else {
                    vid.pause();
                }
            });
        }, { rootMargin: "120px" });

        videos.forEach((v) => observer.observe(v));
    }

    function createGalleryCard(item, isPriority) {
        const imgAttr = isPriority ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"';
        const mediaHTML = item.type === "video"
            ? `<video data-lazy-video data-src="${item.src}" muted loop playsinline preload="none" onerror="this.closest('.gallery-box').style.display='none'"></video>`
            : `<img src="${item.src}" alt="${item.title}" width="400" height="250" ${imgAttr} decoding="async" onerror="this.closest('.gallery-box').style.display='none'">`;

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

    function initGallery() {
        const topTrack = document.getElementById("galleryTrackTop");
        const bottomTrack = document.getElementById("galleryTrackBottom");
        if (!topTrack || !bottomTrack) return;

        const rowTop = SELECTED_WORKS.slice(0, 6);
        const rowBottom = SELECTED_WORKS.slice(6, 12);

        topTrack.innerHTML = [...rowTop, ...rowTop].map((item, idx) => createGalleryCard(item, idx < 2)).join("");
        bottomTrack.innerHTML = [...rowBottom, ...rowBottom].map((item) => createGalleryCard(item, false)).join("");
        observeMedia();
    }

    // 4. DISCIPLINES WHEEL & POPUP
    const DISCIPLINES_DATA = [
        {
            key: "drawing",
            title: "Drawing",
            subtitle: "Illustration & Character Art",
            tags: "• Brand Mascot & Character &nbsp;&nbsp; • Commercial Storyboarding<br>• Digital Editorial Illustration",
            bgGradient: "linear-gradient(180deg, #fcfad9 0%, #fdfcee 100%)",
            items: [
                { type: "image", src: "../img/chon/drawing1.png", title: "My First Artwork", artist: "ชอน", href: "../page/drawingdetail.html?id=01" },
                { type: "image", src: "../img/sunya/Drawing/draw2.jpg", title: "Second Artwork", artist: "ซันย่า", href: "../page/drawingdetail.html?id=02" },
                { type: "image", src: "../img/tan/pic/drawing/Box.jpg", title: "Seventeenth Artwork", artist: "ตาล", href: "../page/drawingdetail.html?id=17" },
                { type: "image", src: "../img/per/Drawing/3DGeometry.jpg", title: "Nineteenth Artwork", artist: "ซุปเปอร์", href: "../page/drawingdetail.html?id=19" }
            ]
        },
        {
            key: "graphic",
            title: "Graphic",
            subtitle: "Branding & Marketing Design",
            tags: "• Logo & Corporate Identity &nbsp;&nbsp; • Packaging & Print<br>• Social Media Key Visual",
            bgGradient: "linear-gradient(180deg, #eaffff 0%, #f4ffff 100%)",
            items: [
                { type: "image", src: "../img/chon/gp1.jpg", title: "My First Artwork", artist: "ชอน", href: "../page/graphicdetail.html?id=01" },
                { type: "image", src: "../img/sunya/Character/gp2.jpg", title: "Fourth Artwork", artist: "ซันย่า", href: "../page/graphicdetail.html?id=04" },
                { type: "image", src: "../img/tan/pic/graphic/gp1.jpg", title: "Sixth Artwork", artist: "ตาล", href: "../page/graphicdetail.html?id=06" },
                { type: "image", src: "../img/bing/pic/gp1.png", title: "Tenth Artwork", artist: "บิง", href: "../page/graphicdetail.html?id=10" }
            ]
        },
        {
            key: "motion",
            title: "Motion",
            subtitle: "2D/3D Animation & Video",
            tags: "• Motion Graphic & Video Editing &nbsp;&nbsp; • 3D Product Visualization<br>• Character Rigging",
            bgGradient: "linear-gradient(180deg, #f9efff 0%, #fcf7ff 100%)",
            items: [
                { type: "video", src: "../img/chon/motion.mp4", title: "First Motion Work", artist: "ชอน", href: "../page/motiondetail.html?id=01" },
                { type: "video", src: "../img/tan/pic/motion/motion1.mp4", title: "Third Motion Work", artist: "ตาล", href: "../page/motiondetail.html?id=03" },
                { type: "video", src: "../img/per/Motion/PINBALL.mp4", title: "Sixth Motion Work", artist: "ซุปเปอร์", href: "../page/motiondetail.html?id=06" },
                { type: "video", src: "../img/meme/pic/100_.mp4", title: "Eighth Motion Work", artist: "เมเม่", href: "../page/motiondetail.html?id=08" }
            ]
        },
        {
            key: "photo",
            title: "Photo",
            subtitle: "Commercial & Product Shoot",
            tags: "• Product & Portrait Studio &nbsp;&nbsp; • Food & Beverage Styling<br>• Retouching & Color Grading",
            bgGradient: "linear-gradient(180deg, #effff4 0%, #f6fff9 100%)",
            items: [
                { type: "image", src: "../img/chon/photo1.jpg", title: "My First Artwork", artist: "ชอน", href: "../page/photodetail.html?id=01" },
                { type: "image", src: "../img/tan/pic/photo/photo1.jpg", title: "Second Artwork", artist: "ตาล", href: "../page/photodetail.html?id=02" },
                { type: "image", src: "../img/bing/pic/photo1.png", title: "Fourth Artwork", artist: "บิง", href: "../page/photodetail.html?id=04" },
                { type: "image", src: "../img/pond/Photo/photo1.jpg", title: "Eighth Artwork", artist: "ปอน", href: "../page/photodetail.html?id=08" }
            ]
        }
    ];

    function initDisciplines() {
        const items = document.querySelectorAll(".discipline-item");
        const popup = document.getElementById("disciplinePopup");
        const popupTitle = document.getElementById("popupTitle");
        const popupBadge = document.getElementById("popupBadge");
        const popupTags = document.getElementById("popupTags");
        const popupGrid = document.getElementById("popupGrid");
        if (!items.length || !popup || !popupTitle || !popupBadge || !popupTags || !popupGrid) return;

        const positions = [
            { x: 0,    y: 55,  z: 140,  scale: 1.05, opacity: 1,    zIndex: 10 },
            { x: -235, y: -5,  z: 0,    scale: 0.88, opacity: 0.92, zIndex: 5  },
            { x: 0,    y: -75, z: -140, scale: 0.78, opacity: 0.85, zIndex: 1  },
            { x: 235,  y: -5,  z: 0,    scale: 0.88, opacity: 0.92, zIndex: 5  }
        ];

        let activeIndex = 0;

        function updateWheel() {
            items.forEach((item, idx) => {
                const posIndex = (idx - activeIndex + 4) % 4;
                const pos = positions[posIndex];
                item.style.transform = `translate(-50%, -50%) translate3d(${pos.x}px, ${pos.y}px, ${pos.z}px) scale(${pos.scale})`;
                item.style.opacity = pos.opacity;
                item.style.zIndex = pos.zIndex;
            });
        }

        function updatePopup(index) {
            const data = DISCIPLINES_DATA[index];
            popup.classList.remove("balloon-pop");
            void popup.offsetWidth;
            popup.classList.add("balloon-pop");

            popup.style.background = data.bgGradient;
            popupTitle.textContent = data.title;
            popupBadge.textContent = data.subtitle;
            popupTags.innerHTML = data.tags;

            popupGrid.innerHTML = data.items.map((entry) => {
                const mediaHTML = entry.type === "video"
                    ? `<video data-lazy-video data-src="${entry.src}" muted loop playsinline preload="none" onerror="this.style.display='none'"></video>`
                    : `<img src="${entry.src}" alt="${entry.title}" width="320" height="155" loading="lazy" decoding="async" onerror="this.style.display='none'">`;

                return `
                    <a href="${entry.href}" class="discipline-work-slot" title="${entry.title} — ${entry.artist}">
                        ${mediaHTML}
                        <span class="discipline-slot-label">${entry.title} · ${entry.artist}</span>
                    </a>
                `;
            }).join("");

            observeMedia();
        }

        items.forEach((item, idx) => {
            item.addEventListener("click", () => {
                if (activeIndex !== idx) {
                    activeIndex = idx;
                    updateWheel();
                    updatePopup(activeIndex);
                }
            });
        });

        updateWheel();
        updatePopup(0);
    }

    // 5. REVIEW STACK
    function initReviews() {
        const stack = document.getElementById("review");
        if (!stack) return;

        let isAnimating = false;
        let goLeft = true;

        function flipTopCard() {
            if (isAnimating) return;
            const cards = stack.querySelectorAll(".review-card");
            const topCard = cards[0];
            if (!topCard || cards.length <= 1) return;

            isAnimating = true;
            topCard.classList.add(goLeft ? "fly-left" : "fly-right");
            goLeft = !goLeft;

            window.setTimeout(() => {
                topCard.classList.remove("fly-left", "fly-right");
                stack.appendChild(topCard);
                isAnimating = false;
            }, 420);
        }

        stack.addEventListener("click", flipTopCard);

        let touchStartX = 0;
        let touchStartY = 0;
        stack.addEventListener("touchstart", (e) => {
            if (!e.touches[0]) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        stack.addEventListener("touchend", (e) => {
            if (!e.changedTouches[0]) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 25 || Math.abs(dy) > 25) flipTopCard();
        }, { passive: true });
    }

    // 6. TRACKING EYES
    function initEyes() {
        const eyes = Array.from(document.querySelectorAll(".eye-socket")).map((socket) => ({
            socket,
            pupil: socket.querySelector(".eye-pupil"),
            currentX: 0,
            currentY: 0,
            targetX: 0,
            targetY: 0
        }));
        if (!eyes.length) return;

        function updateTargets(clientX, clientY) {
            eyes.forEach((eye) => {
                if (!eye.pupil) return;
                const rect = eye.socket.getBoundingClientRect();
                const dx = clientX - (rect.left + rect.width / 2);
                const dy = clientY - (rect.top + rect.height / 2);
                const angle = Math.atan2(dy, dx);
                const maxOffset = Math.max(2, Math.min(rect.width, rect.height) / 2 - 6);
                const distance = Math.min(maxOffset, Math.hypot(dx, dy) / 14);
                eye.targetX = Math.cos(angle) * distance;
                eye.targetY = Math.sin(angle) * distance;
            });
        }

        window.addEventListener("mousemove", (e) => updateTargets(e.clientX, e.clientY), { passive: true });

        function tick() {
            let needsFrame = false;
            eyes.forEach((eye) => {
                if (!eye.pupil) return;
                const dx = eye.targetX - eye.currentX;
                const dy = eye.targetY - eye.currentY;
                if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
                    eye.currentX += dx * 0.2;
                    eye.currentY += dy * 0.2;
                    eye.pupil.style.transform = `translate3d(${eye.currentX.toFixed(2)}px, ${eye.currentY.toFixed(2)}px, 0)`;
                    needsFrame = true;
                }
            });
            if (needsFrame) window.requestAnimationFrame(tick);
        }

        window.addEventListener("mousemove", () => window.requestAnimationFrame(tick), { passive: true });
    }

    // 7. LIGHT STARS (สร้างเฉพาะ 6 ดวงต่อ section แบบเบาๆ)
    function initStars() {
        document.querySelectorAll(".Top-banner, .experience").forEach((section) => {
            for (let i = 0; i < 6; i++) {
                const star = document.createElement("span");
                star.className = "random-star";
                star.textContent = "✳";
                star.style.top = (Math.random() * 80 + 5).toFixed(1) + "%";
                star.style.left = (Math.random() * 90 + 5).toFixed(1) + "%";
                star.style.fontSize = (Math.floor(Math.random() * 14) + 18) + "px";
                star.style.setProperty("--move-x", ((Math.random() - 0.5) * 60).toFixed(0) + "px");
                star.style.setProperty("--move-y", ((Math.random() - 0.5) * 60).toFixed(0) + "px");
                star.style.animationDuration = (Math.random() * 4 + 5).toFixed(1) + "s";
                section.appendChild(star);
            }
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        initSearch();
        initMobileMenu();
        initGallery();
        initDisciplines();
        initReviews();
        initEyes();
        initStars();
    });
})();