document.addEventListener('DOMContentLoaded', () => {
  const disciplinesData = [
    {
      title: "Drawing",
      subtitle: "Illustration & Character Art",
      tags: "• Brand Mascot & Character &nbsp;&nbsp; • Commercial Storyboarding<br>• Digital Editorial Illustration",
      bgGradient: "linear-gradient(180deg, #fcfad9 0%, #fdfcee 100%)",
      slots: ["Character Design 01", "Mascot Art 02", "Storyboard 03", "Editorial 04"]
    },
    {
      title: "Graphic",
      subtitle: "Branding & Marketing Design",
      tags: "• Logo & Corporate Identity &nbsp;&nbsp; • Packaging & Print<br>• Social Media Key Visual",
      bgGradient: "linear-gradient(180deg, #eaffff 0%, #f4ffff 100%)",
      slots: ["Brand Identity 01", "Packaging 02", "Key Visual 03", "Poster Design 04"]
    },
    {
      title: "Motion",
      subtitle: "2D/3D Animation & Video",
      tags: "• Motion Graphic & Video Editing &nbsp;&nbsp; • 3D Product Visualization<br>• Character Rigging",
      bgGradient: "linear-gradient(180deg, #f9efff 0%, #fcf7ff 100%)",
      slots: ["2D Motion 01", "3D Render 02", "Title Sequence 03", "Showreel 04"]
    },
    {
      title: "Photo",
      subtitle: "Commercial & Product Shoot",
      tags: "• Product & Portrait Studio &nbsp;&nbsp; • Food & Beverage Styling<br>• Retouching & Color Grading",
      bgGradient: "linear-gradient(180deg, #effff4 0%, #f6fff9 100%)",
      slots: ["Product Shoot 01", "Studio Portrait 02", "Food Styling 03", "Campaign 04"]
    }
  ];

  const items = document.querySelectorAll('.discipline-item');
  const popup = document.getElementById('disciplinePopup');
  const popupTitle = document.getElementById('popupTitle');
  const popupBadge = document.getElementById('popupBadge');
  const popupTags = document.getElementById('popupTags');
  const popupGrid = document.getElementById('popupGrid');

  const positions = [
    { x: 0,    y: 55,  z: 140,  scale: 1.05, opacity: 1,    zIndex: 10 }, // ด้านหน้า
    { x: -235, y: -5,  z: 0,    scale: 0.88, opacity: 0.92, zIndex: 5  }, // ด้านซ้าย
    { x: 0,    y: -75, z: -140, scale: 0.78, opacity: 0.85, zIndex: 1  }, // ด้านหลังบน
    { x: 235,  y: -5,  z: 0,    scale: 0.88, opacity: 0.92, zIndex: 5  }  // ด้านขวา
  ];

  let activeIndex = 0;
  let autoRotateInterval = null;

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
    const data = disciplinesData[index];

    popup.classList.remove('balloon-pop');
    void popup.offsetWidth;
    popup.classList.add('balloon-pop');

    popup.style.background = data.bgGradient;
    popupTitle.textContent = data.title;
    popupBadge.textContent = data.subtitle;
    popupTags.innerHTML = data.tags;
    popupGrid.innerHTML = data.slots.map(slot => `<div class="discipline-work-slot">${slot}</div>`).join('');
  }

  function rotateClockwise() {
    activeIndex = (activeIndex + 1) % 4;
    updateWheel();
    updatePopup(activeIndex);
  }

  items.forEach((item, idx) => {
    item.addEventListener('click', () => {
      if (activeIndex !== idx) {
        activeIndex = idx;
        updateWheel();
        updatePopup(activeIndex);
        resetAutoTimer();
      }
    });
  });

  function startAutoRotate() {
    autoRotateInterval = setInterval(rotateClockwise, 3000);
  }

  function resetAutoTimer() {
    clearInterval(autoRotateInterval);
    startAutoRotate();
  }

  updateWheel();


  setTimeout(() => {
    rotateClockwise();
    startAutoRotate();
  }, 300);
});