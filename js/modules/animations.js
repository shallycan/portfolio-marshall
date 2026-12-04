
/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

export function initAnimations() {
  const revealElements = document.querySelectorAll(
    [
      ".hero__text",
      ".hero__visual",
      ".about__heading",
      ".about__content",
      ".about__footer",
      ".skills__header",
      ".skill-panel",
      ".skills__status",
      ".projects__header",
      ".project-card",
      ".projects__note",
      ".contact__header",
      ".contact__terminal",
      ".contact__social-card",
      ".contact__status"
    ].join(", ")
  );

  // Jika browser tidak mendukung IntersectionObserver,
  // tampilkan semua elemen secara langsung.
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          // Stop mengamati elemen setelah muncul.
          observerInstance.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal-on-scroll");
    observer.observe(element);
  });
}
