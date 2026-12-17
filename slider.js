// Simple image slider: previous, next, clickable dots, and infinite looping.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const slides = Array.from(slider.querySelectorAll(".slide"));
    const previousButton = slider.querySelector("[data-previous]");
    const nextButton = slider.querySelector("[data-next]");
    const dotsContainer = document.querySelector("[data-dots]");

    if (slides.length === 0 || !previousButton || !nextButton || !dotsContainer) {
      console.error("Slider setup failed: required elements are missing.");
      return;
    }

    let currentIndex = 0;
    const dots = [];

    // Create one navigation dot for each slide.
    slides.forEach((slide, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.textContent = String(index + 1);
      dot.setAttribute("aria-label", `Show image ${index + 1}`);
      dot.addEventListener("click", () => showSlide(index));
      dotsContainer.appendChild(dot);
      dots.push(dot);
    });

    function showSlide(index) {
      // Wrap the index to make navigation loop in both directions.
      currentIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        const active = i === currentIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });

      dots.forEach((dot, i) => {
        const active = i === currentIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
    }

    previousButton.addEventListener("click", () => {
      showSlide(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
      showSlide(currentIndex + 1);
    });

    showSlide(0);
  });
});
