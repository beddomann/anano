// ------------------------
// Welcome Box Typing
// ------------------------
const welcomeText = "Welcome dear ✨ stay here for a while...";
let i = 0;
const welcomeElement = document.getElementById("welcome-text");

function typeWriter() {
    if (i < welcomeText.length) {
        welcomeElement.innerHTML += welcomeText.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    } else {
        setTimeout(() => {
            document.getElementById("welcome-box").style.display = "none";
            openAboutPage();
        }, 1000);
    }
}

typeWriter();

// ------------------------
// Open About Page (on load or menu click)
// ------------------------
function openAboutPage() {
    hideAllTabs();
    document.getElementById("about").style.display = "block";

    // Reset & run animations
    document.querySelector("#about p").innerHTML = "";
    j = 0;
    typeAbout();

    slideIndex = 0;
    showSlides();

    animateFunFacts();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ------------------------
// Menu Click Tabs
// ------------------------
const menuItems = document.querySelectorAll("#menu li");

menuItems.forEach(item => {
    item.addEventListener("click", () => {
        const tabId = item.getAttribute("data-tab");
        hideAllTabs();
        document.getElementById(tabId).style.display = "block";

        if (tabId === "about") {
            openAboutPage();
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

function hideAllTabs() {
    document.querySelectorAll(".tab").forEach(tab => {
        tab.style.display = "none";
    });
}

// ------------------------
// Music Button
// ------------------------
const musicBtn = document.getElementById("music-btn");
const bgMusic = document.getElementById("bg-music");

musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play().catch(() => {});
        musicBtn.textContent = "🎵 Pause Music";
    } else {
        bgMusic.pause();
        musicBtn.textContent = "🎵 Play Music";
    }
});

// ------------------------
// About Me Typing Animation
// ------------------------
const aboutText =
    "Hi, I'm Anano. Nice to meet you here, this is my little corner of the internet where I will share my thoughts, art, and life ✨ "
const aboutParagraph = document.querySelector("#about p");
let j = 0;

function typeAbout() {
    if (j < aboutText.length) {
        aboutParagraph.innerHTML += aboutText.charAt(j);
        j++;
        setTimeout(typeAbout, 20);
        animateFunFacts();

    }
}

// ------------------------
// Fun Facts Animation (Fade + Float)
// ------------------------
function animateFunFacts() {
    const facts = document.querySelectorAll(".fact");

    facts.forEach((fact, index) => {
        fact.classList.remove("show");
        setTimeout(() => {
            fact.classList.add("show");
        }, index * 400);
    });
}

// ------------------------
// Georgia Slideshow
// ------------------------
let slideIndex = 0;

function showSlides() {
    const slides = document.querySelectorAll(".slide");

    slides.forEach(slide => {
        slide.style.display = "none";
    });

    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}
// ------------------------
// Photo Archives – Auto Gallery
// ------------------------
const photoData = [
    { src: "images/archive1.jpg", caption: "a quiet day" },
    { src: "images/archive2.jpg", caption: "somewhere I felt safe" },
    { src: "images/archive3.jpg", caption: "soft memories" },
    { src: "images/archive4.jpg", caption: "held in time" },
    // add as many as you want ↓
];

// Generate many photos automatically
const photoGrid = document.getElementById("photoGrid");

photoData.forEach((photo, index) => {
    const card = document.createElement("div");
    card.className = "photo-card";
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
        <img src="${photo.src}" alt="memory">
        <span class="caption">${photo.caption}</span>
    `;

    photoGrid.appendChild(card);
});
// ------------------------
// Life in China Animation
// ------------------------
// ------------------------
// China Journal Slideshow
// ------------------------
let chinaIndex = 0;
const chinaSlides = document.querySelectorAll(".journal-slide");
const nextBtn = document.querySelector(".journal-btn.next");
const prevBtn = document.querySelector(".journal-btn.prev");

function showChinaSlide(index) {
    chinaSlides.forEach(slide => {
        slide.classList.remove("active");
        const video = slide.querySelector("video");
        if (video) video.pause();
    });

    chinaSlides[index].classList.add("active");

    const activeVideo = chinaSlides[index].querySelector("video");
    if (activeVideo) activeVideo.play();
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", () => {
        chinaIndex = (chinaIndex + 1) % chinaSlides.length;
        showChinaSlide(chinaIndex);
    });

    prevBtn.addEventListener("click", () => {
        chinaIndex = (chinaIndex - 1 + chinaSlides.length) % chinaSlides.length;
        showChinaSlide(chinaIndex);
    });
}
// ------------------------
// Art Dual Slideshow
// ------------------------
function startArtSlideshow(columnSelector, interval = 4000) {
    const slides = document.querySelectorAll(`${columnSelector} .art-slide`);
    let index = 0;

    if (slides.length === 0) return;

    setInterval(() => {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, interval);
}

// left + right (slightly different timing = dreamy)
startArtSlideshow("#art .art-column:nth-child(1)", 4200);
startArtSlideshow("#art .art-column:nth-child(2)", 5200);

// ------------------------
// Favorites Slideshows
// ------------------------
document.querySelectorAll(".fav-slideshow").forEach(slideshow => {
    const slides = slideshow.querySelectorAll(".fav-slide");
    let index = 0;

    if (slides.length <= 1) return;

    setInterval(() => {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, 4000);
});

// ------------------------
// Writing – Book Slideshow
// ------------------------
let bookIndex = 0;
const bookSlides = document.querySelectorAll(".book-slide");

function showBookSlides() {
    bookSlides.forEach(slide => slide.classList.remove("active"));
    bookIndex = (bookIndex + 1) % bookSlides.length;
    bookSlides[bookIndex].classList.add("active");
}

setInterval(showBookSlides, 3500);

// ------------------------
// Writing – Chapter Typing
// ------------------------
const chapterText = `
I didn’t know yet that this was the moment everything began.
Back then, time felt endless.
Like love — quiet, waiting, fragile.
`;

let chapterIndex = 0;
const chapterEl = document.getElementById("chapter-text");

function typeChapter() {
    if (!chapterEl) return;

    if (chapterIndex < chapterText.length) {
        chapterEl.innerHTML += chapterText.charAt(chapterIndex);
        chapterIndex++;
        setTimeout(typeChapter, 40);
    }
}

// Run when Writing tab opens
document.querySelectorAll("#menu li").forEach(item => {
    item.addEventListener("click", () => {
        if (item.getAttribute("data-tab") === "writing") {
            chapterEl.innerHTML = "";
            chapterIndex = 0;
            setTimeout(typeChapter, 600);
        }
    });
});

// ------------------------
// Random Stuff Video Hover
// ------------------------
const videos = document.querySelectorAll(".video-card video");

videos.forEach(video => {
    video.addEventListener("mouseenter", () => {
        video.play();
    });

    video.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
    });
});
