function openSite() {

    const cover = document.getElementById("cover");
    const content = document.getElementById("content");

    cover.style.display = "none";

    content.classList.remove("hidden");

    window.scrollTo(0, 0);

}


// Floating Hearts

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}

setInterval(createHeart, 700);

/* =========================
   CINEMATIC IMAGE GALLERY
========================= */

const galleryImages = document.querySelectorAll(".gallery .photo img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const imageCounter = document.getElementById("imageCounter");

const closeLightbox = document.getElementById("closeLightbox");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");

let currentImage = 0;


// Open selected image

function showImage(index) {

    currentImage = (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentImage];

    lightboxImage.src = selectedImage.src;

    lightboxCaption.textContent =
        selectedImage.parentElement.querySelector("p").textContent;

    imageCounter.textContent =
        `${currentImage + 1} / ${galleryImages.length}`;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
}


// Close image

function closeGallery() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


// Next image

function showNext() {

    showImage(currentImage + 1);

}


// Previous image

function showPrevious() {

    showImage(currentImage - 1);

}


// Click on gallery photos

galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {

        showImage(index);

    });

});


// Navigation buttons

nextImage.addEventListener("click", showNext);

prevImage.addEventListener("click", showPrevious);


// Close button

closeLightbox.addEventListener("click", closeGallery);


// Click outside image

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        closeGallery();
    }

});


// Keyboard controls

document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeGallery();
    }

    if (event.key === "ArrowRight") {
        showPrevious();
    }

    if (event.key === "ArrowLeft") {
        showNext();
    }

});
/* =========================
   SCROLL REVEAL SYSTEM
========================= */

// Select elements to animate

const revealElements = document.querySelectorAll(
    "section, .photo, .video-box"
);

// Create observer

const revealObserver = new IntersectionObserver(
    function(entries, observer) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


// Add reveal class and observe elements

revealElements.forEach(function(element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

const loveText = `يا ملك ❤️

مهما حصل بينا، ومهما اختلفنا،
إنتي لسه البنت اللي قلبي اختارها.

أنا مش عايز حكايتنا تقف عند خلاف،
أنا عايز نكمل ونعيش ذكريات أحلى من كل اللي فات.

بحبك يا لوكه ❤️`;

surpriseButton.addEventListener("click", function () {
    surpriseMessage.classList.add("active");
    surpriseButton.style.display = "none";

    surpriseMessage.innerHTML = `
        <h2>يا ملك ❤️</h2>
        <p id="typingText"></p>
    `;

    const typingText = document.getElementById("typingText");
    let index = 0;

    function typeWriter() {
        if (index < loveText.length) {
            typingText.innerHTML +=
                loveText[index] === "\n" ? "<br>" : loveText[index];

            index++;
            setTimeout(typeWriter, 65);
        }
    }

    typeWriter();

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});