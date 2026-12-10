
/* =================================
   FLOATING ROMANTIC HEARTS
================================= */

const heartContainer = document.getElementById("hearts");

function createHeart() {
    if (!heartContainer) return;

    const heart = document.createElement("span");

    heart.classList.add("heart");

    const heartSymbols = ["♥", "💗", "💜", "💕", "♡"];

    heart.innerHTML =
        heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 500);


/* =================================
   SMOOTH NAVIGATION
================================= */

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


/* =================================
   MEMORIES SCROLL ANIMATION
================================= */

const memoryCards = document.querySelectorAll(".memory-card");

const memoryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            memoryObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

memoryCards.forEach(card => {
    memoryObserver.observe(card);
});


/* =================================
   FLOATING HEARTS IN MEMORIES PAGE
================================= */

const memoriesSection = document.getElementById("memories");

function createMemoryHeart() {
    if (!memoriesSection) return;

    const heart = document.createElement("span");

    heart.classList.add("memory-heart");

    const symbols = ["💗", "💜", "♡", "💕", "✨"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (6 + Math.random() * 5) + "s";

    memoriesSection.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);
}

setInterval(createMemoryHeart, 900);


/* =================================
   INTERACTIVE PHOTO GALLERY
================================= */

const memories = [
    {
        image: "images/6.png",
        title: "My Favorite Person ❤️",
        caption: "Every moment with you is special."
    },
    {
        image: "images/4.png",
        title: "Our Happy Moments 🌷",
        caption: "Your smile makes my world brighter."
    },
    {
        image: "images/3.png",
        title: "Just You and Me 💗",
        caption: "I want to make more memories with you."
    }
];

let currentImage = 0;

function openGallery(index) {
    currentImage = index;

    document.getElementById("lightbox").classList.add("active");

    showImage();

    document.body.style.overflow = "hidden";
}

function closeGallery() {
    document.getElementById("lightbox").classList.remove("active");

    document.body.style.overflow = "";
}

function showImage() {
    const memory = memories[currentImage];

    const image = document.getElementById("lightbox-img");

    // Restart image animation
    image.classList.remove("image-animation");

    image.src = memory.image;

    void image.offsetWidth;

    image.classList.add("image-animation");

    document.getElementById("lightbox-title").textContent = memory.title;

    document.getElementById("lightbox-caption").textContent = memory.caption;

    document.getElementById("image-counter").textContent =
        `${currentImage + 1} / ${memories.length}`;
}

function changeImage(direction) {
    currentImage += direction;

    if (currentImage >= memories.length) {
        currentImage = 0;
    }

    if (currentImage < 0) {
        currentImage = memories.length - 1;
    }

    showImage();
}

// Close popup by clicking outside the photo
document.getElementById("lightbox").addEventListener("click", function(event) {
    if (event.target === this) {
        closeGallery();
    }
});

// Keyboard controls
document.addEventListener("keydown", function(event) {
    const lightbox = document.getElementById("lightbox");

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeGallery();
    if (event.key === "ArrowRight") changeImage(1);
    if (event.key === "ArrowLeft") changeImage(-1);
});


/* =================================
   LIGHT AND DARK MODE
================================= */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("monthsaryTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {
    if (!themeToggle) return;

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.innerHTML = "☀️ Light Mode";
    } else {
        themeToggle.innerHTML = "🌙 Dark Mode";
    }
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("monthsaryTheme", "dark");
        } else {
            localStorage.setItem("monthsaryTheme", "light");
        }

        updateThemeButton();
    });
}
