const websites = [
    { url: "https://kikigameplays.github.io/T1/", name: "Kikinha Gameplays" },
    { url: "https://eduardo-hora.github.io/Portfolio/", name: "Eduardo Hora" },
    { url: "https://diana-coelho.github.io/Portfolio/", name: "Diana Coelho" },
    { url: "https://ahliyah-luna.github.io/Portfolio/", name: "Ahliyah Luna" },
    { url: "https://joana-p-pinto.github.io/Joana-Portfolio/", name: "Joana Pinto" }
];

const preview = document.querySelector("[data-webdev-preview]");
const previous = document.querySelector("[data-webdev-previous]");
const next = document.querySelector("[data-webdev-next]");
const status = document.querySelector("[data-webdev-status]");
const visitLink = document.querySelector("[data-webdev-visit]");
let currentWebsite = 0;

function showWebsite(index) {
    currentWebsite = (index + websites.length) % websites.length;
    const website = websites[currentWebsite];
    preview.src = website.url;
    preview.title = `Website ${currentWebsite + 1} of ${websites.length}: ${website.name}`;
    status.textContent = preview.title;
    visitLink.href = website.url;
    visitLink.setAttribute("aria-label", `Visit ${website.name} live site (opens in a new tab)`);
}

previous.addEventListener("click", () => showWebsite(currentWebsite - 1));
next.addEventListener("click", () => showWebsite(currentWebsite + 1));
