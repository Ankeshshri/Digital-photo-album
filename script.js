let images = [];
let currentIndex = 0;

let autoSlideInterval = null;

function uploadImages() {
    let input = document.getElementById("imageInput");
    let gallery = document.getElementById("gallery");

    for (let file of input.files) {
        let reader = new FileReader();

        reader.onload = function(event) {
            images.push(event.target.result);

            // Add to gallery
            let img = document.createElement("img");
            img.src = event.target.result;
            img.onclick = () => openSlideshow(images.indexOf(event.target.result));

            gallery.appendChild(img);
        };

        reader.readAsDataURL(file);
    }
}

function openSlideshow(index) {
    currentIndex = index;
    document.getElementById("slideshowImage").src = images[currentIndex];
    startSlideshow(); // Start auto-slideshow when opening
}

function nextSlide() {
    if (images.length === 0) return;
    currentIndex = (currentIndex + 1) % images.length;
    openSlideshow(currentIndex);
}

function prevSlide() {
    if (images.length === 0) return;
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    openSlideshow(currentIndex);
}

function startSlideshow() {
    // If already playing, don’t start again
    if (autoSlideInterval !== null) return;

    autoSlideInterval = setInterval(() => {
        nextSlide();
    }, 3000); // Change image every 3 seconds

    console.log("Slideshow started");
}

function stopSlideshow() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = null;

    console.log("Slideshow stopped");
}

function togglePlayPause() {
    let btn = document.getElementById("playPauseBtn");

    if (autoSlideInterval === null) {
        startSlideshow();
        btn.textContent = "⏸";   // show pause icon
    } else {
        stopSlideshow();
        btn.textContent = "▶";   // show play icon
    }
}




