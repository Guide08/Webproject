/* TEAM DATA — แบ่งตาม 3 แถว (แถว 1–2 แถวละ 4 คน, แถว 3 มี 3 คน) */
const teamRowsData = [
    // แถวที่ 1 (theme-blue)
    [
        {
            name: "นางสาว รัฐธิดา เซ็นเสถียร",
            shortName: "ซันย่า",
            role: "CEO • Project Management",
            image: "../img/รูปภาพคน/ซันย่า1.jpg"
        },
        {
            name: "นางสาว พรนัชชา สุริยงค์",
            shortName: "ปอน",
            role: "Co-Founder • Strategy",
            image: "../img/รูปภาพคน/ปอน.jpg"
        },
        {
            name: "นางสาว ภัสสร วงศ์พิพิธ",
            shortName: "แฮม",
            role: "Art Director",
            image: "../img/รูปภาพคน/แฮม.jpg"
        },
        {
            name: "นาย จักรพรรณ การุณยฐิติ",
            shortName: "กาย",
            role: "Producer",
            image: "../img/รูปภาพคน/พี่กาย.jpg"
        }
    ],
    // แถวที่ 2 (theme-yellow)
    [
        {
            name: "นาง สาวกรชนก สร้อยทอง",
            shortName: "ตอง",
            role: "Character & Illustrator",
            image: "../img/รูปภาพคน/ตอง.jpg"
        },
        {
            name: "นางสาว ณัฐณิชา สองธานี",
            shortName: "ตาล",
            role: "Graphic Designer",
            image: "../img/รูปภาพคน/ตาล.jpg"
        },
        {
            name: "นางสาว อรอนงค์ พุ่มพวง",
            shortName: "เมเม่",
            role: "Motion Designer",
            image: "../img/รูปภาพคน/เมเม่.jpg"
        },
        {
            name: "นาย จักริน ภัทรพสุกุล",
            shortName: "บิง",
            role: "Photographer",
            image: "../img/รูปภาพคน/บิง2.jpg"
        }
    ],
    // แถวที่ 3 (theme-teal) — 3 คน
    [
        {
            name: "นาย วรากร เฟื่องฟู",
            shortName: "ไกด์",
            role: "Frontend Developer",
            image: "../img/รูปภาพคน/ไกด์.jpg"
        },
        {
            name: "นาย ธีรภัทร สุคําภา",
            shortName: "ซุปเปอร์",
            role: "Backend Developer",
            image: "../img/รูปภาพคน/เป้อ.jpg"
        },
        {
            name: "นาย พชร นามสอน",
            shortName: "ชอน",
            role: "UI/UX & Web",
            image: "../img/รูปภาพคน/ชอน.jpg"
        }
    ]
];

const AUTO_CYCLE_INTERVAL = 2600; // ความเร็วในการเลื่อนวนต่อคน (มิลลิวินาที)

document.addEventListener("DOMContentLoaded", () => {
    const rows = document.querySelectorAll(".team-row");

    rows.forEach((row, rowIndex) => {
        const members = teamRowsData[rowIndex];
        if (!members || members.length === 0) return;

        const cardStack = row.querySelector(".card-stack");
        const stackItems = Array.from(row.querySelectorAll(".card-stack .stack-item"));
        const memberCard = row.querySelector(".member-card");
        const nameEl = row.querySelector(".member-badge strong");
        const roleEl = row.querySelector(".member-badge small");
        const photoBox = row.querySelector(".member-photo");

        let activeIndex = -1;
        let timerId = null;
        let isPaused = false;

        function selectMember(index, animate = true) {
            const safeIndex = ((index % members.length) + members.length) % members.length;
            const member = members[safeIndex];
            if (!member || safeIndex === activeIndex) return;
            activeIndex = safeIndex;

            stackItems.forEach((item, idx) => {
                if (idx >= members.length) return;
                item.classList.toggle("is-active", idx === safeIndex);
            });

            if (nameEl) nameEl.textContent = member.name;
            if (roleEl) roleEl.textContent = member.role;
            if (photoBox) {
                photoBox.innerHTML = `<img src="${member.image}" alt="${member.name}">`;
            }

            if (memberCard && animate) {
                memberCard.classList.remove("is-switching");
                void memberCard.offsetWidth;
                memberCard.classList.add("is-switching");
            }
        }

        function startAutoCycle() {
            stopAutoCycle();
            if (isPaused || members.length <= 1) return;

            timerId = window.setInterval(() => {
                if (!isPaused) {
                    selectMember(activeIndex + 1, true);
                }
            }, AUTO_CYCLE_INTERVAL);
        }

        function stopAutoCycle() {
            if (timerId !== null) {
                window.clearInterval(timerId);
                timerId = null;
            }
        }

        stackItems.forEach((item, idx) => {
            const member = members[idx];
            if (!member) {
                item.style.display = "none";
                return;
            }

            item.style.display = "";
            item.style.setProperty("--i", idx);
            item.innerHTML = `
                <img src="${member.image}" alt="${member.name}" loading="lazy">
                <span class="stack-tag">${member.shortName || `0${idx + 1}`}</span>
            `;
            item.setAttribute("tabindex", "0");
            item.setAttribute("role", "button");
            item.setAttribute("aria-label", `ดูข้อมูล ${member.name}`);

            item.addEventListener("mouseenter", () => {
                isPaused = true;
                stopAutoCycle();
                selectMember(idx, true);
            });

            item.addEventListener("click", () => {
                selectMember(idx, true);
                startAutoCycle();
            });

            item.addEventListener("focus", () => {
                isPaused = true;
                stopAutoCycle();
                selectMember(idx, true);
            });

            item.addEventListener("blur", () => {
                isPaused = false;
                startAutoCycle();
            });
        });

        // หยุดชั่วคราวเมื่อชี้กองการ์ดหรือการ์ดขวา แล้วกลับมาเลื่อนต่อเมื่อเอาเมาส์ออก
        [cardStack, memberCard].forEach((el) => {
            if (!el) return;
            el.addEventListener("mouseenter", () => {
                isPaused = true;
                stopAutoCycle();
            });
            el.addEventListener("mouseleave", () => {
                isPaused = false;
                startAutoCycle();
            });
        });

        // ถ้าสลับแท็บเบราว์เซอร์แล้วกลับมา ให้เลื่อนต่อลื่นๆ
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                stopAutoCycle();
            } else if (!isPaused) {
                startAutoCycle();
            }
        });

        selectMember(0, false);
        startAutoCycle();
    });
});