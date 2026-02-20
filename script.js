const gallery = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = lightbox.querySelector("img");
const closeBtn = lightbox.querySelector(".close");
const prevBtn = lightbox.querySelector(".prev");
const nextBtn = lightbox.querySelector(".next");
const filterBtns = document.querySelectorAll(".filter-buttons button");

let currentIndex = 0;

// Open Lightbox
gallery.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Prev Button
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + gallery.length) % gallery.length;
  lightboxImg.src = gallery[currentIndex].src;
});

// Next Button
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % gallery.length;
  lightboxImg.src = gallery[currentIndex].src;
});

// Close on outside click
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.style.display = "none";
});

// Filter functionality
filterBtns.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.getAttribute("data-filter");
    gallery.forEach(img => {
      if (filter === "all" || img.getAttribute("data-category") === filter) {
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    });
  });
});
