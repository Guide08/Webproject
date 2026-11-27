/* SITE SEARCH */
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

document.addEventListener("DOMContentLoaded", () => {
    const widget = document.getElementById("searchWidget");
    const input = document.getElementById("siteSearchInput");
    const triggerBtn = document.getElementById("searchTriggerBtn");
    const resultsBox = document.getElementById("searchResults");

    if (!widget || !input || !resultsBox) return;

    function openResults(html) {
        resultsBox.innerHTML = html;
        resultsBox.hidden = false;
        requestAnimationFrame(() => {
            resultsBox.classList.add("is-open");
        });
    }

    function closeResults() {
        resultsBox.classList.remove("is-open");
        window.setTimeout(() => {
            if (!resultsBox.classList.contains("is-open")) {
                resultsBox.hidden = true;
            }
        }, 220);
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
                matches
                    .map(
                        (item) => `
                        <a href="${item.url}" class="search-result-item">
                            <span class="search-result-title">${item.title}</span>
                            <span class="search-result-meta">${item.category}</span>
                        </a>
                    `
                    )
                    .join("")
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
        if (input.value.trim()) {
            filterItems(input.value);
        }
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const matches = filterItems(input.value);
            if (matches.length > 0) {
                window.location.href = matches[0].url;
            }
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
                if (matches.length > 0) {
                    window.location.href = matches[0].url;
                }
            }
        });
    }

    document.addEventListener("click", (e) => {
        if (!widget.contains(e.target)) {
            if (!input.value.trim()) {
                widget.classList.remove("is-expanded");
            }
            closeResults();
        }
    });
});