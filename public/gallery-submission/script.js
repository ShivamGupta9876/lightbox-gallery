const photographs = [
  {
    id: "tide-at-first-light",
    title: "Tide at first light",
    location: "Oregon Coast, USA",
    category: "nature",
    categoryLabel: "Nature",
    image: "./images/tide-at-first-light.jpg",
    alt: "Soft morning light falling across a quiet rocky shoreline",
    aspect: "landscape",
  },
  {
    id: "the-long-way-home",
    title: "The long way home",
    location: "Lisbon, Portugal",
    category: "architecture",
    categoryLabel: "Architecture",
    image: "./images/the-long-way-home.jpg",
    alt: "A quiet old city street framed by warm stone buildings",
    aspect: "portrait",
  },
  {
    id: "where-the-pines-end",
    title: "Where the pines end",
    location: "Dolomites, Italy",
    category: "nature",
    categoryLabel: "Nature",
    image: "./images/where-the-pines-end.jpg",
    alt: "Dark evergreen trees meeting a still alpine lake",
    aspect: "landscape",
  },
  {
    id: "a-place-for-the-day",
    title: "A place for the day",
    location: "Studio study No. 04",
    category: "still-life",
    categoryLabel: "Still life",
    image: "./images/a-place-for-the-day.jpg",
    alt: "A sculptural ceramic vessel on a sunlit table",
    aspect: "portrait",
  },
];

const gallery = document.querySelector("#gallery-grid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxCategory = document.querySelector("#lightbox-category");
const lightboxLocation = document.querySelector("#lightbox-location");
const lightboxCounter = document.querySelector("#lightbox-counter");
const visibleCount = document.querySelector("#visible-count");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
let activeFilter = "all";
let visiblePhotographs = photographs;
let activePhotoIndex = 0;

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

function createPhotoCard(photo, index) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = `photo-card photo-card--${photo.aspect}`;
  card.setAttribute("aria-label", `Open ${photo.title}, ${photo.location}`);
  card.dataset.photoIndex = String(index);

  const image = document.createElement("img");
  image.className = "photo-image";
  image.src = photo.image;
  image.alt = photo.alt;
  image.loading = "lazy";
  image.decoding = "async";

  const details = document.createElement("span");
  details.className = "photo-details";

  const title = document.createElement("span");
  title.className = "photo-title";
  title.textContent = photo.title;

  const meta = document.createElement("span");
  meta.className = "photo-meta";
  meta.textContent = `${photo.categoryLabel} · ${photo.location}`;

  const indexLabel = document.createElement("span");
  indexLabel.className = "photo-index";
  indexLabel.textContent = formatNumber(index + 1);
  indexLabel.setAttribute("aria-hidden", "true");

  details.append(title, meta);
  card.append(image, details, indexLabel);
  card.addEventListener("click", () => openPhoto(index));
  return card;
}

function updateFilterCounts() {
  for (const button of filterButtons) {
    const filter = button.dataset.filter;
    const count = photographs.filter((photo) => filter === "all" || photo.category === filter).length;
    const countElement = button.querySelector("[data-count]");
    if (countElement) countElement.textContent = formatNumber(count);
  }
}

function renderGallery() {
  visiblePhotographs = photographs.filter((photo) => activeFilter === "all" || photo.category === activeFilter);
  gallery.replaceChildren(...visiblePhotographs.map(createPhotoCard));
  visibleCount.textContent = formatNumber(visiblePhotographs.length);
}

function setFilter(filter) {
  activeFilter = filter;
  for (const button of filterButtons) {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }
  renderGallery();
}

function showPhoto(index) {
  const photo = visiblePhotographs[index];
  if (!photo) return;

  activePhotoIndex = index;
  lightboxImage.src = photo.image;
  lightboxImage.alt = photo.alt;
  lightboxTitle.textContent = photo.title;
  lightboxCategory.textContent = photo.categoryLabel;
  lightboxLocation.textContent = photo.location;
  lightboxCounter.textContent = `${formatNumber(index + 1)} / ${formatNumber(visiblePhotographs.length)}`;
}

function openPhoto(index) {
  showPhoto(index);
  if (!lightbox.open) lightbox.showModal();
}

function movePhoto(direction) {
  if (visiblePhotographs.length < 1) return;
  const nextIndex = (activePhotoIndex + direction + visiblePhotographs.length) % visiblePhotographs.length;
  showPhoto(nextIndex);
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    if (button.dataset.filter) setFilter(button.dataset.filter);
  });
}

document.querySelector("#previous-photo").addEventListener("click", () => movePhoto(-1));
document.querySelector("#next-photo").addEventListener("click", () => movePhoto(1));
document.querySelector("[data-close]").addEventListener("click", () => lightbox.close());

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    movePhoto(-1);
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    movePhoto(1);
  }
});

updateFilterCounts();
renderGallery();