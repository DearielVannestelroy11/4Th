// 1. MATRIX ANIMATION
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const chars = "Anniversary4th";
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ff66b2';
    ctx.font = fontSize + 'px monospace';
    drops.forEach((y, i) => {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(drawMatrix, 40);

// 2. INTRO 3-2-1
const sequence = ["3", "2", "1", "HAPPY", "4Th", "ANNIVERSARY", "SAYANG💖"];
let step = 0;
function showNextText() {
    const display = document.getElementById('text-display');
    if (step < sequence.length) {
        display.innerText = sequence[step];
        display.style.opacity = 1;
        setTimeout(() => {
            display.style.opacity = 0;
            step++;
            setTimeout(showNextText, 400);
        }, 800);
    } else {
        document.getElementById('intro-overlay').style.display = 'none';
        document.getElementById('main-container').classList.remove('hidden');
    }
}

// 3. INTERACTION & TYPEWRITER
let hasTyped = false;
function typeWriter(text, i) {
    if (i < text.length) {
        document.getElementById("typewriter-text").innerHTML += text.charAt(i);
        setTimeout(() => typeWriter(text, i + 1), 70);
    }
}

function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.className = "heart";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
}

function bukaSurat() {
    document.getElementById('bgm').play();
    document.getElementById('section-quotes').scrollIntoView({ behavior: 'smooth' });
    if (!hasTyped) {
        hasTyped = true;
        setTimeout(() => {
            typeWriter("- We've Come This Far, Let's Keep Going Luvv...", 0);
            setInterval(createHeart, 600);
        }, 1000);
    }
}

// 4. BUKU 3D
let flippedPages = 0;
function flipPage(element, index) {
    if (!element.classList.contains('flipped')) {
        element.classList.add('flipped');
        flippedPages++;
        setTimeout(() => { element.style.zIndex = 10 + flippedPages; }, 500);
    } else {
        element.classList.remove('flipped');
        flippedPages--;
        setTimeout(() => { element.style.zIndex = 5 - index; }, 500);
    }
}

// 5. OBSERVER UNTUK I LOVE YOU
const finalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.5 });

document.addEventListener("DOMContentLoaded", () => {
    finalObserver.observe(document.getElementById('section-final'));
    setTimeout(showNextText, 500); // Mulai Intro
});