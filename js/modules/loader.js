
/* =========================================
   LOADER
========================================= */

export function initLoader() {
  const loader = document.querySelector("#site-loader");

  if (!loader) return;

  let isFinished = false;

  const startTime = Date.now();
  const minimumDisplayTime = 2000; // 1 detik

  function finishLoading() {
    if (isFinished) return;

    isFinished = true;

    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(
      0,
      minimumDisplayTime - elapsedTime
    );

    setTimeout(() => {
      loader.classList.add("is-loaded");

      loader.addEventListener(
        "transitionend",
        () => loader.remove(),
        { once: true }
      );

      // Fallback jika transitionend tidak terpanggil
      setTimeout(() => loader.remove(), 800);
    }, remainingTime);
  }

  // Tunggu seluruh aset halaman selesai dimuat
  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, {
      once: true
    });
  }

  // Hindari loader tertinggal saat kembali dari browser cache
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) finishLoading();
  });
}
