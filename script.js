// Mahnını başladır (1:24)
const music = document.getElementById("music");

function playMusic() {
    music.currentTime = 84;
    music.play();
}

// 17 İyun 2026 tarixinə sayğac
const targetDate = new Date("June 17, 2026 00:00:00").getTime();

function updateCounter() {
    const now = new Date().getTime();
    let distance = now - targetDate;

    // Əgər tarix gəlməyibsə, geri sayım göstər
    if (distance < 0) {
        distance = Math.abs(distance);
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerHTML = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerHTML = String(seconds).padStart(2, "0");
}

setInterval(updateCounter, 1000);
updateCounter();

// Hədiyyə düyməsi
function openGift() {
    document.getElementById("finalMessage").style.display = "block";

    // Konfeti effekti
    for (let i = 0; i < 80; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.top = "-20px";
        heart.style.fontSize = (20 + Math.random() * 30) + "px";
        heart.style.transition = "5s linear";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.top = "110%";
        }, 100);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}