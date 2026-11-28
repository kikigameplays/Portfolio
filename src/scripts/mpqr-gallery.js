const thumbnails = [...document.querySelectorAll("[data-gallery-image]")];
const dialog = document.querySelector("[data-gallery-dialog]");
const currentImage = document.querySelector("[data-gallery-current]");
const status = document.querySelector("[data-gallery-status]");
let currentIndex = 0;

function showImage(index) {
    currentIndex = (index + thumbnails.length) % thumbnails.length;
    const image = thumbnails[currentIndex].querySelector("img");
    currentImage.src = image.currentSrc || image.src;
    currentImage.alt = image.alt;
    status.textContent = `Image ${currentIndex + 1} of ${thumbnails.length}: ${image.alt}`;
}

thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => {
        showImage(index);
        dialog.showModal();
    });
});

document.querySelector("[data-gallery-previous]").addEventListener("click", () => {
    showImage(currentIndex - 1);
});

document.querySelector("[data-gallery-next]").addEventListener("click", () => {
    showImage(currentIndex + 1);
});

document.querySelector("[data-gallery-close]").addEventListener("click", () => {
    dialog.close();
});

dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        showImage(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showImage(currentIndex + 1);
    } else if (event.key === "Escape") {
        event.preventDefault();
        dialog.close();
    }
});

dialog.addEventListener("click", event => {
    if (event.target === dialog) {
        dialog.close();
    }
});
