window.addEventListener("load", () => {
  // เลือกทั้ง .Top-banner และ .experience พร้อมกันเลย
  const sections = document.querySelectorAll(".Top-banner, .experience");

  sections.forEach((section) => {
    for (let i = 0; i < 12; i++) {
      const star = document.createElement("span");
      star.className = "random-star";
      star.textContent = "✳";
      star.style.top = Math.random() * 85 + "%";
      star.style.left = Math.random() * 95 + "%";
      star.style.fontSize = Math.floor(Math.random() * 20) + 20 + "px";
      star.style.setProperty("--move-x", (Math.random() - 0.5) * 100 + "px");
      star.style.setProperty("--move-y", (Math.random() - 0.5) * 100 + "px");
      star.style.animationDuration = (Math.random() * 4 + 4).toFixed(1) + "s";

      if (Math.random() > 0.5) {
        star.style.animationDirection = "alternate-reverse";
      }
      section.appendChild(star);
    }
  });
}, 300);