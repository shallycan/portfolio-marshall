
export function initProjectLightbox() {
  const lightbox = document.querySelector("#project-lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxCaption = document.querySelector("#lightbox-caption");
  const lightboxCounter = document.querySelector("#lightbox-counter");

  const closeButton = document.querySelector("#lightbox-close");
  const prevButton = document.querySelector("#lightbox-prev");
  const nextButton = document.querySelector("#lightbox-next");

  if (
    !lightbox ||
    !lightboxImage ||
    !lightboxCaption ||
    !lightboxCounter ||
    !closeButton ||
    !prevButton ||
    !nextButton
  ) {
    console.warn("Project Lightbox: Required HTML elements not found.");
    return;
  }

  let currentGallery = null;
  let currentImages = [];
  let currentIndex = 0;
  let previousOverflow = "";

  const captions = [
    "DASHBOARD",
    "DATA BIBIT",
    "LAPORAN STOK"
  ];

  function updateLightbox(index) {
    if (!currentImages.length) return;

    currentIndex =
      (index + currentImages.length) % currentImages.length;

    const selectedImage = currentImages[currentIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    lightboxCaption.textContent =
      captions[currentIndex] || selectedImage.alt;

    lightboxCounter.textContent =
      `${String(currentIndex + 1).padStart(2, "0")} / ${String(currentImages.length).padStart(2, "0")}`;

    // Synchronize the original gallery
    const dots = currentGallery.querySelectorAll("[data-gallery-dot]");

    if (dots[currentIndex]) {
      dots[currentIndex].click();
    }
  }

  function openLightbox(gallery, index) {
    currentGallery = gallery;

    currentImages = Array.from(
      gallery.querySelectorAll("[data-gallery-image]")
    );

    if (!currentImages.length) return;

    previousOverflow = document.body.style.overflow;

    updateLightbox(index);

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = previousOverflow;

    lightboxImage.src = "";
    lightboxImage.alt = "";

    currentGallery = null;
    currentImages = [];
  }

  function showPrevious() {
    updateLightbox(currentIndex - 1);
  }

  function showNext() {
    updateLightbox(currentIndex + 1);
  }

  // Open lightbox when the gallery visual is clicked
document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  gallery.addEventListener("click", (event) => {

    // Jangan membuka lightbox saat tombol gallery diklik
    if (event.target.closest("button")) return;

    const clickedImage = event.target.closest("[data-gallery-image]");
    const clickedOverlay = event.target.closest(
      ".project-card__image-overlay"
    );

    // Jika gambar diklik langsung
    if (clickedImage) {
      const images = Array.from(
        gallery.querySelectorAll("[data-gallery-image]")
      );

      const index = images.indexOf(clickedImage);

      openLightbox(gallery, index);
      return;
    }

    // Jika overlay menutupi gambar, ambil gambar yang sedang aktif
    if (clickedOverlay) {
      const images = Array.from(
        gallery.querySelectorAll("[data-gallery-image]")
      );

      const activeIndex = images.findIndex((image) =>
        image.classList.contains("is-active")
      );

      openLightbox(gallery, activeIndex >= 0 ? activeIndex : 0);
    }
  });
});

  // Navigation buttons
  closeButton.addEventListener("click", closeLightbox);
  prevButton.addEventListener("click", showPrevious);
  nextButton.addEventListener("click", showNext);

  // Close when clicking the dark backdrop
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      showPrevious();
    }

    if (event.key === "ArrowRight") {
      showNext();
    }
  });
}
