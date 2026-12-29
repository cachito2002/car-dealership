const gallery = document.querySelector(".vehicle-gallery");
const prevButton = document.querySelector(".carousel-prev");
const nextButton = document.querySelector(".carousel-next");

if (nextButton) {
  nextButton.addEventListener("click", () => {
    gallery.scrollBy({ left: gallery.clientWidth, behavior: "smooth" });
  });

  prevButton.addEventListener("click", () => {
    gallery.scrollBy({ left: -gallery.clientWidth, behavior: "smooth" });
  });
}
