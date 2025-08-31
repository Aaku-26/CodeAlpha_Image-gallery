document.addEventListener("DOMContentLoaded", () => {
  const figures = document.querySelectorAll(".gallery figure");
  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lb-image");
  const lbCaption = document.getElementById("lb-caption");
  const closeBtn = document.getElementById("lb-close");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const filterBtns = document.querySelectorAll(".filters .btn");
  const searchInput = document.getElementById("searchInput");
  const toggleGrayscale = document.getElementById("toggleGrayscale");
  const toggleBlur = document.getElementById("toggleBlur");

  let currentIndex = 0;

  /* --- Lightbox open --- */
  figures.forEach((fig, index) => {
    fig.addEventListener("click", () => {
      currentIndex = index;
      showLightbox(fig);
    });
  });

  function showLightbox(fig) {
    const img = fig.querySelector("img");
    lbImage.src = fig.dataset.full || img.src;
    lbCaption.textContent = fig.querySelector(".caption").textContent;
    lightbox.classList.add("active");
  }

  /* --- Close Lightbox --- */
  closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("active");
    lbImage.src = "";
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("active");
      lbImage.src = "";
    }
  });

  /* --- Navigation --- */
  function showNext() {
    currentIndex = (currentIndex + 1) % figures.length;
    showLightbox(figures[currentIndex]);
  }
  function showPrev() {
    currentIndex = (currentIndex - 1 + figures.length) % figures.length;
    showLightbox(figures[currentIndex]);
  }
  nextBtn.addEventListener("click", showNext);
  prevBtn.addEventListener("click", showPrev);

  /* --- Keyboard controls --- */
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "Escape") lightbox.classList.remove("active");
  });

  /* --- Filtering by category --- */
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.removeAttribute("data-active"));
      btn.setAttribute("data-active", "true");
      const filter = btn.dataset.filter;

      figures.forEach((fig) => {
        if (filter === "all" || fig.dataset.category === filter) {
          fig.style.display = "";
        } else {
          fig.style.display = "none";
        }
      });
    });
  });

  /* --- Search filter --- */
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    figures.forEach((fig) => {
      const caption = fig.querySelector(".caption").textContent.toLowerCase();
      fig.style.display = caption.includes(query) ? "" : "none";
    });
  });

  /* --- Bonus: FX toggles --- */
  toggleGrayscale.addEventListener("change", () => {
    document.querySelector(".gallery").classList.toggle("fx-grayscale", toggleGrayscale.checked);
  });
  toggleBlur.addEventListener("change", () => {
    document.querySelector(".gallery").classList.toggle("fx-blur", toggleBlur.checked);
  });

  /* --- Touch swipe for mobile --- */
  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });
  lightbox.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (diff > 50) showPrev();
    if (diff < -50) showNext();
  });
});
