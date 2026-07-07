console.log("JavaScript Loaded");

// ================================
// IMAGE LIGHTBOX
// ================================

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightboxImg");

const closeBtn = document.getElementById("closeBtn");

// Open Lightbox

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        console.log("Clicked");

        const img = item.querySelector("img");

        lightbox.style.display = "flex";

        lightboxImg.src = img.src;

        lightboxImg.alt = img.alt;

    });

});

// Close Button

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

// Close when clicking outside the image

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        lightbox.style.display = "none";

    }

});

// Close with ESC key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        lightbox.style.display = "none";

    }

});