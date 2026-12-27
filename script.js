 // Automatically update copyright year
    document.getElementById("year").textContent =
      new Date().getFullYear();

    // Pause other videos when one starts playing
    const videos = document.querySelectorAll("video");

    videos.forEach((video) => {
      video.addEventListener("play", () => {
        videos.forEach((otherVideo) => {
          if (otherVideo !== video) {
            otherVideo.pause();
          }
        });
      });
    });



document.querySelectorAll(".video-carousel").forEach((carousel) => {

  const cards = Array.from(
    carousel.querySelectorAll(".carousel-card")
  );

  const prev = carousel.querySelector(".prev-btn");
  const next = carousel.querySelector(".next-btn");
  const counter = carousel.querySelector(".slide-count");

  let current = 0;

  function updateCarousel() {

    const total = cards.length;

    cards.forEach((card, index) => {

      let offset = index - current;

      // Shortest circular distance
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const video = card.querySelector("video");

      card.classList.remove("active", "behind");

      if (offset === 0) {

        card.style.transform =
          "translate(-50%, 0) scale(1)";

        card.style.zIndex = 5;
        card.style.opacity = 1;
        card.classList.add("active");

      } else {

        const direction = offset < 0 ? -1 : 1;
        const distance = Math.abs(offset);

        card.style.transform =
          `translate(calc(-50% + ${direction * distance * 65}%), 0) scale(${Math.max(0.55, 1 - distance * 0.18)})`;

        card.style.zIndex = 5 - distance;
        card.style.opacity = distance <= 2 ? 0.65 : 0;
        card.classList.add("behind");

      }

      // Stop videos when they move out of focus
      if (offset !== 0 && video) {
        video.pause();
      }

    });

    counter.textContent =
      `${String(current + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  }

  next.addEventListener("click", () => {
    current = (current + 1) % cards.length;
    updateCarousel();
  });

  prev.addEventListener("click", () => {
    current = (current - 1 + cards.length) % cards.length;
    updateCarousel();
  });

  // Click a background card to bring it forward
  cards.forEach((card, index) => {
    card.addEventListener("click", (event) => {

      if (index === current) return;

      event.preventDefault();

      current = index;
      updateCarousel();

    });
  });

  updateCarousel();

});

