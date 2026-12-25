const startDate = new Date("2024-03-31T00:00:00");

function getDayCount() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const daysSinceStart = Math.floor((today - startDate) / 86400000);
  return Math.max(0, daysSinceStart + (daysSinceStart >= 0 ? 1 : 0));
}

document.getElementById("day-count").textContent =
  getDayCount().toLocaleString("en-US");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(element);
});

const gallery = document.getElementById("photo-gallery");
const photoPageSize = 8;
let activePhotoAlbum = "story";
let visiblePhotoCount = photoPageSize;

function loadGallery() {
  try {
    const photos = window.photoLibrary;
    if (!Array.isArray(photos)) throw new Error("Photo library is unavailable");
    gallery.dataset.photos = JSON.stringify(photos);
    renderGallery(activePhotoAlbum);
    document.getElementById("surprise-memory").disabled = false;
  } catch (error) {
    gallery.innerHTML =
      '<p class="gallery-error">The photo collection could not be loaded.</p>';
  }
}

function renderGallery(category) {
  const photos = JSON.parse(gallery.dataset.photos || "[]");
  gallery.innerHTML = "";
  const filtered = photos.filter((photo) => photo.albums.includes(category));

  if (!filtered.length) {
    gallery.innerHTML =
      '<p class="gallery-error">More memories will appear here soon.</p>';
    document.getElementById("show-more-photos").hidden = true;
    return;
  }

  filtered.slice(0, visiblePhotoCount).forEach((photo, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item reveal";

    if (index % 7 === 1 || index % 7 === 5) figure.classList.add("tall");
    if (index % 11 === 4) figure.classList.add("wide");

    const image = document.createElement("img");
    image.src = `${encodeURIComponent(photo.folder)}/${encodeURIComponent(photo.name)}`;
    image.alt =
      photo.folder === "her"
        ? "A portrait of Anushka"
        : "A shared memory of Ameya and Anushka";
    image.loading = "lazy";

    const caption = document.createElement("figcaption");
    caption.textContent =
      category === "portraits"
        ? "A little moment of her"
        : "A little moment together";

    figure.append(image, caption);
    gallery.appendChild(figure);
    observer.observe(figure);
    figure.addEventListener("click", () => openLightbox(image.src));
  });

  document.getElementById("show-more-photos").hidden =
    visiblePhotoCount >= filtered.length;
}

loadGallery();

document.querySelectorAll("[data-category]").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll("[data-category]").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    activePhotoAlbum = tab.dataset.category;
    visiblePhotoCount = photoPageSize;
    renderGallery(activePhotoAlbum);
  });
});

document.getElementById("show-more-photos").addEventListener("click", () => {
  visiblePhotoCount += photoPageSize;
  renderGallery(activePhotoAlbum);
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");

function openLightbox(src) {
  lightboxImage.src = src;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

document
  .querySelector(".lightbox-close")
  .addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeLetter();
  }
});

document.getElementById("open-surprise").addEventListener("click", () => {
  document.getElementById("welcome").classList.add("closed");
  launchConfetti(70);
});

const envelope = document.getElementById("envelope");
const letterModal = document.getElementById("letter-modal");
const letter = document.getElementById("letter");
const letterClose = document.getElementById("letter-close");

function closeLetter() {
  if (!letterModal.classList.contains("open")) return;
  letterModal.classList.remove("open");
  letterModal.setAttribute("aria-hidden", "true");
  envelope.classList.remove("open");
  envelope.focus();
}

envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  letterModal.classList.add("open");
  letterModal.setAttribute("aria-hidden", "false");
  letter.focus();
  launchConfetti(45);
});

letterClose.addEventListener("click", closeLetter);
letterModal.addEventListener("click", (event) => {
  if (event.target === letterModal) closeLetter();
});

document.getElementById("love-button").addEventListener("click", (event) => {
  for (let index = 0; index < 18; index += 1) {
    const heart = document.createElement("span");
    heart.textContent = "♥";
    heart.style.cssText =
      `position:fixed;z-index:120;left:${event.clientX}px;top:${event.clientY}px;` +
      `color:${index % 2 ? "#a85d55" : "#dfc2b8"};font-size:${12 + Math.random() * 18}px;` +
      `pointer-events:none;transition:all ${1.2 + Math.random()}s ease-out;`;
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translate(${(Math.random() - 0.5) * 300}px, ${-180 - Math.random() * 300}px) rotate(${Math.random() * 180}deg)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 2400);
  }
});

document.querySelectorAll(".note-card").forEach((card) => {
  card.addEventListener("click", () => {
    const isOpen = card.classList.toggle("open");
    card.setAttribute("aria-expanded", String(isOpen));
  });
});

const complimentMessages = [
  "Official finding: you are still Ameya’s favorite plot twist.",
  "Breaking news: local woman continues to make her boyfriend forget his sentence.",
  "1,000-day review complete. Verdict: would choose you again. Immediately.",
  "Urgent reminder: your smile has excellent reviews from one very devoted fan.",
  "Achievement unlocked: you inspired an entire website. That’s pretty powerful.",
  "The bureau has investigated. You are, in fact, ridiculously easy to adore.",
  "Today's forecast: 100% chance of Ameya thinking about you.",
  "Important notice: distance is measured in miles, missing you is measured in 'a lot'.",
];
let previousCompliment = -1;

document.getElementById("dispense-compliment").addEventListener("click", () => {
  let nextCompliment = Math.floor(Math.random() * complimentMessages.length);
  if (nextCompliment === previousCompliment) {
    nextCompliment = (nextCompliment + 1) % complimentMessages.length;
  }
  previousCompliment = nextCompliment;
  document.getElementById("compliment-output").textContent =
    complimentMessages[nextCompliment];

  const ticket = document.getElementById("compliment-ticket");
  ticket.classList.remove("fresh");
  void ticket.offsetWidth;
  ticket.classList.add("fresh");
  launchConfetti(18);
});

const fortunes = [
  "Your luckiest number is 1,000. Your luckiest thing is finding each other.",
  "A future memory is already looking forward to meeting you both.",
  "Forecast: more laughter, more tea, and choosing each other all over again.",
  "You have been promoted to Chief Keeper of Ameya’s Heart. The position is permanent.",
  "A lovely adventure awaits—subject to calendars, plane tickets, and snack planning.",
  "The next time you laugh together will be a very good day.",
  "A reminder from the universe: you are somebody’s favorite plot twist.",
];
let previousFortune = -1;

document.getElementById("fortune-button").addEventListener("click", () => {
  let nextFortune = Math.floor(Math.random() * fortunes.length);
  if (nextFortune === previousFortune) {
    nextFortune = (nextFortune + 1) % fortunes.length;
  }
  previousFortune = nextFortune;
  document.getElementById("fortune-message").textContent =
    fortunes[nextFortune];

  const fortuneBox = document.querySelector(".fortune-box");
  fortuneBox.classList.remove("cracked");
  void fortuneBox.offsetWidth;
  fortuneBox.classList.add("cracked");
  launchConfetti(22);
});

const flowerButton = document.getElementById("flower-button");
const bouquetScene = document.getElementById("bouquet-scene");
flowerButton.addEventListener("click", () => {
  bouquetScene.classList.remove("delivered");
  void bouquetScene.offsetWidth;
  bouquetScene.classList.add("delivered");
  flowerButton.innerHTML =
    'Send another bouquet <span aria-hidden="true">✿</span>';
  document.getElementById("bouquet-message").textContent =
    "A little bouquet for you, with all my love.";
  launchConfetti(32);
});

const dateIdeas = [
  "Recreate your first McDonald’s date: two orders, one call, same butterflies.",
  "Make tea together and trade one favorite story from this week.",
  "Pick a film, press play together, and debate the snack choices.",
  "Choose one song for each other and tell the story behind it.",
  "Plan a dream day in each other’s city: no budget, maximum imagination.",
  "Order matching desserts and appoint yourselves professional food critics.",
  "Try a photo scavenger hunt: capture something that reminds you of each other.",
  "Make a two-person playlist, one song at a time, until you lose track of whose turn it is.",
];
let dateWheelRotation = 0;
let previousDateIdea = -1;

document.getElementById("spin-date").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const wheel = document.getElementById("date-wheel");
  const idea = document.getElementById("date-idea");
  let nextIdea = Math.floor(Math.random() * dateIdeas.length);
  if (nextIdea === previousDateIdea) {
    nextIdea = (nextIdea + 1) % dateIdeas.length;
  }
  previousDateIdea = nextIdea;
  dateWheelRotation += 1440 + Math.floor(Math.random() * 360);
  wheel.style.transform = `rotate(${dateWheelRotation}deg)`;
  button.disabled = true;
  button.textContent = "Spinning…";
  idea.setAttribute("aria-busy", "true");

  window.setTimeout(() => {
    idea.textContent = dateIdeas[nextIdea];
    idea.setAttribute("aria-busy", "false");
    button.disabled = false;
    button.textContent = "Spin again ↻";
    launchConfetti(14);
  }, 1150);
});

let courtStage = 0;
const court = document.getElementById("love-court");
const courtButton = document.getElementById("court-button");
const courtVerdict = document.getElementById("court-verdict");

courtButton.addEventListener("click", () => {
  if (courtStage === 0) {
    court.classList.add("verdict-revealed");
    courtVerdict.textContent =
      "Guilty! Sentence: a lifetime of being adored, plus unlimited appeals for tea and McDonald’s dates.";
    courtButton.textContent = "Appeal the verdict";
    courtStage = 1;
    launchConfetti(20);
  } else if (courtStage === 1) {
    courtVerdict.textContent =
      "Appeal denied. The jury finds you too adorable to be let off the hook.";
    courtButton.textContent = "Replay the case";
    courtStage = 2;
  } else {
    court.classList.remove("verdict-revealed");
    courtVerdict.textContent = "The court is ready to hear the case.";
    courtButton.textContent = "Hear the verdict";
    courtStage = 0;
  }
});

const secretGiftButton = document.getElementById("secret-gift-button");
secretGiftButton.addEventListener("click", () => {
  const gift = document.getElementById("secret-gift");
  if (gift.classList.contains("open")) return;
  gift.classList.add("open");
  secretGiftButton.setAttribute("aria-expanded", "true");
  secretGiftButton.querySelector(".gift-button-label").textContent =
    "Gift opened with love";
  document
    .getElementById("secret-gift-message")
    .setAttribute("aria-hidden", "false");
  launchConfetti(28);
});

const hugDelivery = document.getElementById("hug-delivery");
const hugButton = document.getElementById("hug-button");
const hugStatus = document.getElementById("hug-status");

hugButton.addEventListener("click", () => {
  hugDelivery.classList.remove("delivered");
  void hugDelivery.offsetWidth;
  hugDelivery.classList.add("delivered");
  hugButton.disabled = true;
  hugButton.textContent = "Hug in transit…";
  hugStatus.textContent = "Dispatch alert: one very enthusiastic squeeze is on its way.";

  window.setTimeout(() => {
    hugStatus.textContent =
      "Delivered! Your long-distance hug from Ameya is good for unlimited real hugs later.";
    hugButton.disabled = false;
    hugButton.textContent = "Send another hug";
    launchConfetti(18);
  }, 1350);
});

document.getElementById("surprise-memory").addEventListener("click", () => {
  const photos = JSON.parse(gallery.dataset.photos || "[]");
  if (!photos.length) return;
  const photo = photos[Math.floor(Math.random() * photos.length)];
  openLightbox(
    `${encodeURIComponent(photo.folder)}/${encodeURIComponent(photo.name)}`,
  );
  launchConfetti(24);
});

function launchConfetti(count) {
  const colors = ["#a85d55", "#dfc2b8", "#a9ab96", "#d8c5a5", "#fffdf9"];
  for (let index = 0; index < count; index += 1) {
    const piece = document.createElement("span");
    piece.style.cssText =
      `position:fixed;z-index:121;left:${Math.random() * 100}vw;top:-20px;` +
      `width:${5 + Math.random() * 7}px;height:${8 + Math.random() * 12}px;` +
      `background:${colors[index % colors.length]};pointer-events:none;` +
      `transform:rotate(${Math.random() * 180}deg);` +
      `transition:transform ${2.5 + Math.random() * 2}s linear,top ${2.5 + Math.random() * 2}s linear,opacity 3s ease;`;
    document.body.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.top = `${80 + Math.random() * 40}vh`;
      piece.style.transform = `rotate(${360 + Math.random() * 720}deg) translateX(${(Math.random() - 0.5) * 100}px)`;
      piece.style.opacity = "0";
    });
    setTimeout(() => piece.remove(), 5200);
  }
}

const progress = document.querySelector(".scroll-progress");
window.addEventListener("scroll", () => {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${height ? (window.scrollY / height) * 100 : 0}%`;
});

const videoPageSize = 3;
let allVideos = [];
let activeVideoAlbum = "together";
let visibleVideoCount = videoPageSize;

function renderVideos() {
  const grid = document.getElementById("video-grid");
  const filtered = allVideos.filter(
    (video) => video.album === activeVideoAlbum,
  );
  grid.innerHTML = "";
  filtered.slice(0, visibleVideoCount).forEach((clip) => {
    const card = document.createElement("figure");
    card.className = "video-card reveal";
    const video = document.createElement("video");
    video.src = `${encodeURIComponent(clip.folder)}/${encodeURIComponent(clip.name)}`;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    card.appendChild(video);
    grid.appendChild(card);
    observer.observe(card);
    card.addEventListener("click", () => {
      if (video.paused) {
        document.querySelectorAll(".video-card video").forEach((item) => {
          if (item !== video) item.pause();
        });
        video.controls = true;
        video.play();
      } else {
        video.pause();
      }
    });
  });
  document.getElementById("show-more-videos").hidden =
    visibleVideoCount >= filtered.length;
}

document.querySelectorAll("[data-video-category]").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll("[data-video-category]").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    activeVideoAlbum = tab.dataset.videoCategory;
    visibleVideoCount = videoPageSize;
    renderVideos();
  });
});

document.getElementById("show-more-videos").addEventListener("click", () => {
  visibleVideoCount += videoPageSize;
  renderVideos();
});

function loadVideos() {
  try {
    allVideos = window.videoLibrary;
    if (!Array.isArray(allVideos))
      throw new Error("Video library is unavailable");
    renderVideos();
  } catch (error) {
    document.getElementById("video-grid").innerHTML =
      '<p class="gallery-error">The video memories could not be loaded.</p>';
  }
}

loadVideos();
