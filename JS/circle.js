window.addEventListener("load", () => {
  const targetSection = document.querySelector(".disciplines");
  if (!targetSection) return;

  const colors = ["#ffd6e0", "#c1f0f6", "#fde2e4", "#eae4e9", "#ffef9f"];

  for (let i = 0; i < 10; i++) {
    const circle = document.createElement("span");
    circle.className = "floating-circle";

    const size = Math.floor(Math.random() * 70) + 40 + "px";
    circle.style.width = size;
    circle.style.height = size;
    circle.style.top = Math.random() * 85 + "%";
    circle.style.left = Math.random() * 90 + "%";
    circle.style.background = colors[Math.floor(Math.random() * colors.length)];

    circle.style.setProperty("--move-x", (Math.random() - 0.5) * 200 + "px");  
    circle.style.setProperty("--move-y", (Math.random() - 0.5) * 200 + "px");
    circle.style.animationDuration = (Math.random() * 3 + 3).toFixed(1) + "s";  
    targetSection.appendChild(circle);
  }
}, 300);