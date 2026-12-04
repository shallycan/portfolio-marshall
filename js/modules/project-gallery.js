
export function initProjectGallery() {
  const galleries = document.querySelectorAll("[data-gallery]");

  galleries.forEach((gallery) => {
    const images = gallery.querySelectorAll("[data-gallery-image]");
    const prevButton = gallery.querySelector("[data-gallery-prev]");
    const nextButton = gallery.querySelector("[data-gallery-next]");
    const dots = gallery.querySelectorAll("[data-gallery-dot]");
    const caption = gallery.querySelector("[data-gallery-caption]");
    const counter = gallery.querySelector("[data-gallery-counter]");

    const card = gallery.closest(".project-card");
    const thumbnails =
      card?.querySelectorAll("[data-gallery-thumbnail]") ?? [];

    // Deteksi project berdasarkan nama screenshot pertama
    const firstImageSrc = images[0]?.getAttribute("src") ?? "";

    let captions = [];

    if (firstImageSrc.includes("narttadin-")) {
      captions = [
        "DASHBOARD",
        "DATA BIBIT",
        "LAPORAN STOK"
      ];
    } else if (firstImageSrc.includes("library-")) {
      captions = [
        "PEMINJAMAN",
        "KATEGORI BUKU",
        "BOOK MENU"
      ];
    } else if (firstImageSrc.includes("dprd-")) {
      captions = [
        "BERANDA",
        "TENTANG",
        "ALUR PENDAFTARAN",
        "FAQ"
      ];
    }

    let currentIndex = 0;

    // Tampilkan screenshot yang dipilih
    function showImage(index) {
      if (images.length === 0) return;

      currentIndex = (index + images.length) % images.length;

      // Update screenshot utama
      images.forEach((image, i) => {
        image.classList.toggle("is-active", i === currentIndex);
      });

      // Update dots
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === currentIndex);
      });

      // Update thumbnail
      thumbnails.forEach((thumbnail, i) => {
        const isActive = i === currentIndex;

        thumbnail.classList.toggle("is-active", isActive);
        thumbnail.setAttribute("aria-pressed", String(isActive));
      });

      // Update caption
      if (caption) {
        caption.textContent =
          captions[currentIndex] ?? `SCREENSHOT ${currentIndex + 1}`;
      }

      // Update counter
      if (counter) {
        counter.textContent =
          `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
      }
    }

    // Previous
    prevButton?.addEventListener("click", () => {
      showImage(currentIndex - 1);
    });

    // Next
    nextButton?.addEventListener("click", () => {
      showImage(currentIndex + 1);
    });

    // Dots navigation
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showImage(index);
      });
    });

    // Thumbnail navigation
    thumbnails.forEach((thumbnail, index) => {
      thumbnail.addEventListener("click", () => {
        showImage(index);
      });
    });

    // Initial state
    showImage(0);
  });
}
