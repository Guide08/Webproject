document.addEventListener("DOMContentLoaded", () => {
    const eyes = Array.from(document.querySelectorAll(".eye-socket")).map((socket) => {
        const pupil = socket.querySelector(".eye-pupil");
        return {
            socket,
            pupil,
            currentX: 0,
            currentY: 0,
            targetX: 0,
            targetY: 0
        };
    });

    if (eyes.length === 0) return;

    function updateTargets(clientX, clientY) {
        eyes.forEach((eye) => {
            if (!eye.pupil) return;
            const rect = eye.socket.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const dx = clientX - centerX;
            const dy = clientY - centerY;
            const angle = Math.atan2(dy, dx);

            const socketRadius = Math.min(rect.width, rect.height) / 2;
            const pupilRadius = Math.min(eye.pupil.offsetWidth, eye.pupil.offsetHeight) / 2;
            const maxOffset = Math.max(2, socketRadius - pupilRadius - 1.5);
            const distance = Math.min(maxOffset, Math.hypot(dx, dy) / 14);

            eye.targetX = Math.cos(angle) * distance;
            eye.targetY = Math.sin(angle) * distance;
        });
    }

    window.addEventListener("mousemove", (e) => {
        updateTargets(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) {
            updateTargets(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    function animateEyes() {
        eyes.forEach((eye) => {
            if (!eye.pupil) return;
            eye.currentX += (eye.targetX - eye.currentX) * 0.18;
            eye.currentY += (eye.targetY - eye.currentY) * 0.18;
            eye.pupil.style.transform = `translate3d(${eye.currentX.toFixed(2)}px, ${eye.currentY.toFixed(2)}px, 0)`;
        });

        window.requestAnimationFrame(animateEyes);
    }

    animateEyes();
});