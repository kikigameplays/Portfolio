const sourceImages = [...document.querySelectorAll('[data-building-image="source"]')]
    .sort((first, second) => Number(first.dataset.buildingOrder) - Number(second.dataset.buildingOrder));
const versions = [...document.querySelectorAll('[data-building-image="versions"]')];
const dialog = document.querySelector("[data-building-dialog]");
const currentImage = document.querySelector("[data-building-current]");
const lightboxStatus = document.querySelector("[data-building-lightbox-status]");
const versionStatus = document.querySelector("[data-building-version-status]");
let currentGroup = sourceImages;
let currentIndex = 0;
let versionIndex = 0;

function showLightboxImage(index) {
    currentIndex = (index + currentGroup.length) % currentGroup.length;
    const image = currentGroup[currentIndex].querySelector("img");
    currentImage.src = image.currentSrc || image.src;
    currentImage.alt = image.alt;
    lightboxStatus.textContent = `Image ${currentIndex + 1} of ${currentGroup.length}: ${image.alt}`;
}

function openLightbox(group, index) {
    currentGroup = group;
    showLightboxImage(index);
    dialog.showModal();
}

function showVersion(index) {
    versionIndex = (index + versions.length) % versions.length;
    versions.forEach((version, versionNumber) => {
        version.hidden = versionNumber !== versionIndex;
    });
    versionStatus.textContent = `${versionIndex + 1} of ${versions.length}`;
}

sourceImages.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => openLightbox(sourceImages, index));
});

versions.forEach((version, index) => {
    version.addEventListener("click", () => openLightbox(versions, index));
});

document.querySelector("[data-building-previous]").addEventListener("click", () => {
    showVersion(versionIndex - 1);
});

document.querySelector("[data-building-next]").addEventListener("click", () => {
    showVersion(versionIndex + 1);
});

document.querySelector("[data-building-lightbox-previous]").addEventListener("click", () => {
    showLightboxImage(currentIndex - 1);
});

document.querySelector("[data-building-lightbox-next]").addEventListener("click", () => {
    showLightboxImage(currentIndex + 1);
});

document.querySelector("[data-building-close]").addEventListener("click", () => {
    dialog.close();
});

dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        showLightboxImage(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showLightboxImage(currentIndex + 1);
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
