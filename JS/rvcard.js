document.addEventListener("DOMContentLoaded", () => {
    const stack = document.getElementById("review") || document.getElementById("reviewStack");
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
        }, 460);
    }

    // 1. เลื่อนลูกกลิ้งเมาส์บนกองกระดาษ -> ปลิวสลับซ้าย-ขวา
    stack.addEventListener("wheel", (e) => {
        e.preventDefault();
        flipTopCard();
    }, { passive: false });

    // 2. คลิกที่การ์ด -> ปลิวสลับซ้าย-ขวาได้ด้วย
    stack.addEventListener("click", () => {
        flipTopCard();
    });

    // 3. ปัดนิ้วบนมือถือ / แท็บเล็ต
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
        if (Math.abs(dx) > 25 || Math.abs(dy) > 25) {
            flipTopCard();
        }
    }, { passive: true });
});