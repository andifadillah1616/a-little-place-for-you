// PINDAH HALAMAN

let currentPage = 1;

const pages = document.querySelectorAll(".page");
const dots = document.querySelectorAll(".dot");

function showPage(number) {

    if (number < 1 || number > pages.length) return;

    pages.forEach(page => {
        page.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    pages[number - 1].classList.add("active");
    dots[number - 1].classList.add("active");

    currentPage = number;

}

function nextPage() {
    showPage(currentPage + 1);
}

function prevPage() {
    showPage(currentPage - 1);
}

function restart() {
    showPage(1);
}


// ANIMASI AMPLOP

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

const typing = document.getElementById("typing");

let alreadyTyped = false;

const letterText = `
Aku cuma mau bilang terima kasih karena sudah jadi kamu.

Mungkin aku nggak selalu pandai menyampaikan apa yang aku rasakan, tapi aku senang bisa mengenal kamu dan punya kesempatan untuk membuat hal kecil seperti ini.

Semoga saat kamu melihat halaman ini, kamu ingat kalau ada seseorang yang selalu berharap kamu bahagia, yang suka melihat kamu tersenyum, dan yang menganggap kamu istimewa dengan cara kamu sendiri.

Jangan lupa jaga diri baik-baik, ya.

Kamu pantas mendapatkan banyak hal baik.

♡
`;

envelope.addEventListener("click", function() {

    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    setTimeout(() => {

        letter.classList.add("show");

        if (!alreadyTyped) {

            alreadyTyped = true;

            let index = 0;

            const timer = setInterval(() => {

                typing.textContent = letterText.slice(0, index);

                index++;

                if (index > letterText.length) {
                    clearInterval(timer);
                }

            }, 30);

        }

    }, 700);

});


// ZOOM FOTO

function zoom(image) {

    const modal = document.getElementById("zoomModal");

    const zoomImage = document.getElementById("zoomImage");

    zoomImage.src = image.src;

    modal.classList.add("show");

}

function closeZoom() {

    document.getElementById("zoomModal").classList.remove("show");

}



// ANIMASI HATI

const heartContainer = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "heart";

    heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (12 + Math.random() * 15) + "px";

    heart.style.animationDuration = (8 + Math.random() * 7) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 15000);

}

setInterval(createHeart, 1200);


// NAVIGASI KEYBOARD

document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {
        nextPage();
    }

    if (event.key === "ArrowLeft") {
        prevPage();
    }

    if (event.key === "Escape") {
        closeZoom();
    }

});