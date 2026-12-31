```javascript
// ==========================================
// PERSONALIZED NEW YEAR WISHES 2027
// ==========================================

// DATABASE OF 18 PEOPLE

const personalWishes = {

    "Neha": {
        dob: "14/04/1983",
        wish: "Happy New Year mom! May your year be filled with beautiful memories! ❤️"
    },

    "Rahul": {
        dob: "20/04/1981",
        wish: "Happy New Year uncle! May this year be better than the previous years and bring new memories making this year memorable!"
    },

    "Stupid": {
        dob: "04/03/2010",
        wish: "Happy New Year Priya! Wishing you a wonderful year ahead! ✨"
    },

    "Dumbhead": {
        dob: "06/07/2008",
        wish: " Happy new year dumbo! I wish this year brings more happiness to you then the previous one . May this become a memorable year for you and you may always remember this year and enjoy this year at its absolute best."
    },

    "Palak": {
        dob: "02/06/2007",
        wish: "Happy new year cupcake! I wish this year turns out to be better than the previous ones and you achieve all your goals and this year fills your life with joy .I also wish that you score good marks in neet"
    },

    "Anaya": {
        dob: "28/06/2012",
        wish: "Happy new year my granddaughter! May this year bring joy and happiness to your life and you get the things you desire in your life."
    },

    "Arshad": {
        dob: "06/05/2010",
        wish: "Happy new year oryon ! May you reach 1000 elo in chess and enjoy this year at its best."
    },

    "Abhinav": {
        dob: "21/01/1989",
        wish: "Happy new year teacher! May this year bring you joy and your work-life balance gets better and you enjoy this year at its absolute best."
    },

    "Ankur": {
        dob: "21/01/1989",
        wish: "Happy new year mama! May 2027 bring you endless opportunities, unexpected happiness, and beautiful memories."
    },

    "Puja": {
        dob: "18/06/1980",
        wish: "Happy new year massi! The best chapters of your life may still be waiting to be written. Make 2027 unforgettable."
    },

    "Manish": {
        dob: "16/12/1978",
        wish: "Happy new year mausa ji! May this New Year fill your home with laughter, your heart with peace, and your life with countless blessings."
    },

    "Daksh": {
        dob: "17/08/2008",
        wish: "Happy new year bhaiya! May the coming year bring new opportunities, sweet moments, and success in everything you do."
    },

    "Lakshdeep": {
        dob: "23/10/1955",
        wish: "Happy new year nana ji! May God bless you with strength, good health, and happiness throughout 2027."
    },

    "Aditya": {
        dob: "03/10/2010",
        wish: "Happy new year mere bhai! May the year ahead not just bring you new opportunities, but also the courage to turn your dreams into reality. Leave behind what weighs you down, carry forward what makes you stronger, and make every moment of 2027 worth remembering! 🎆"
    },

    "Vedant": {
        dob: "28/08/2010",
        wish: "Happy new year mere bhai! May this year bring new happy moments in your life and don't worry much, this brother will always be by your side."
    },

    "Amber": {
        dob: "27/03/2009",
        wish: "Happy New Year my intellect friend! ✨ May 2027 bring you endless opportunities, exciting discoveries, and meaningful experiences. Keep questioning, keep learning, and never lose that brilliant mind of yours. May you achieve everything you aspire to and make this year truly unforgettable! ❤️"
    },

    "Tripta": {
        dob: "03/05/1958",
        wish: `❤️ Happy New Year 2027, Nani Maa! ❤️

May this New Year bring you endless happiness, good health, peace and countless beautiful moments.

Your love, blessings and affection mean the world to me. May God always keep you smiling and bless you with a long, healthy and joyful life. I am truly blessed to have you in my life.

Lots of love and warm wishes, Nani Maa! 🥰🙏❤️`
    }

};


// ==========================================
// REALISTIC CANVAS FIREWORKS ENGINE
// ==========================================

let canvas;
let ctx;

let fireworks = [];
let particles = [];

let animationRunning = false;
let launchTimer = null;
let launchCount = 0;


// ==========================================
// FIREWORKS AUDIO
// ==========================================

let fireworkSound;

function initializeFireworkAudio() {

    fireworkSound = document.getElementById("fireworkSound");

    if (!fireworkSound) {
        console.error("Fireworks audio not found!");
        return;
    }

    fireworkSound.volume = 0.7;

}

function playFireworkSound() {

    if (!fireworkSound) return;

    fireworkSound.currentTime = 0;

    fireworkSound.play().catch(error => {
        console.log("Audio playback error:", error);
    });

}


// ==========================================
// INITIALIZE CANVAS
// ==========================================

function initializeFireworks() {

    canvas = document.getElementById("fireworksCanvas");

    if (!canvas) {
        console.error("Fireworks canvas not found in HTML!");
        return false;
    }

    ctx = canvas.getContext("2d");

    if (!ctx) {
        console.error("Canvas context unavailable!");
        return false;
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    return true;

}


// ==========================================
// RESIZE CANVAS
// ==========================================

function resizeCanvas() {

    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}


// ==========================================
// FIREWORK COLORS
// ==========================================

const fireworkColors = [
    "#ffd700",
    "#00d9ff",
    "#ff3b81",
    "#a855f7",
    "#ffffff",
    "#ff8c00",
    "#ff4d4d"
];


// ==========================================
// CREATE ROCKET
// ==========================================

function createFirework() {

    const x = Math.random() * window.innerWidth;

    const targetY =
        window.innerHeight * (0.15 + Math.random() * 0.4);

    const color =
        fireworkColors[
            Math.floor(Math.random() * fireworkColors.length)
        ];

    fireworks.push({

        x: x,
        y: window.innerHeight + 10,

        targetY: targetY,

        speed: 7 + Math.random() * 3,

        color: color,

        trail: []

    });

}


// ==========================================
// CREATE EXPLOSION
// ==========================================

function explode(x, y, color) {

    const count = 100;

    for (let i = 0; i < count; i++) {

        const angle = (Math.PI * 2 * i) / count;

        const speed = 1.5 + Math.random() * 5;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,

            decay: 0.008 + Math.random() * 0.012,

            color: color,

            radius: 1.5 + Math.random() * 2,

            gravity: 0.045

        });

    }

}


// ==========================================
// DRAW ROCKET AND TRAIL
// ==========================================

function drawRocket(rocket) {

    rocket.trail.push({
        x: rocket.x,
        y: rocket.y
    });

    if (rocket.trail.length > 12) {
        rocket.trail.shift();
    }

    ctx.beginPath();

    rocket.trail.forEach((point, index) => {

        if (index === 0) {
            ctx.moveTo(point.x, point.y);
        } else {
            ctx.lineTo(point.x, point.y);
        }

    });

    ctx.strokeStyle = rocket.color;
    ctx.lineWidth = 2;

    ctx.shadowBlur = 15;
    ctx.shadowColor = rocket.color;

    ctx.stroke();

    ctx.shadowBlur = 0;

    ctx.beginPath();

    ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);

    ctx.fillStyle = "#ffffff";
    ctx.fill();

}


// ==========================================
// DRAW EXPLOSION PARTICLES
// ==========================================

function drawParticles() {

    for (let i = particles.length - 1; i >= 0; i--) {

        const particle = particles[i];

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += particle.gravity;

        particle.vx *= 0.99;
        particle.vy *= 0.99;

        particle.alpha -= particle.decay;

        if (particle.alpha <= 0) {
            particles.splice(i, 1);
            continue;
        }

        ctx.globalAlpha = particle.alpha;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 12;
        ctx.shadowColor = particle.color;

        ctx.fill();

    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

}


// ==========================================
// ANIMATION ENGINE
// ==========================================

function animateFireworks() {

    if (!animationRunning) return;

    ctx.fillStyle = "rgba(0, 0, 0, 0.18)";

    ctx.fillRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    // Move rockets

    for (let i = fireworks.length - 1; i >= 0; i--) {

        const rocket = fireworks[i];

        rocket.y -= rocket.speed;

        drawRocket(rocket);

        if (rocket.y <= rocket.targetY) {

            explode(
                rocket.x,
                rocket.y,
                rocket.color
            );

            fireworks.splice(i, 1);

        }

    }


    // Draw particles

    drawParticles();


    // Continue animation

    if (fireworks.length > 0 || particles.length > 0) {

        requestAnimationFrame(animateFireworks);

    } else {

        animationRunning = false;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

    }

}


// ==========================================
// LAUNCH FIREWORKS
// ==========================================

function launchFireworks() {

    if (!canvas || !ctx) {
        console.error("Fireworks engine is not initialized!");
        return;
    }

    if (launchTimer) {
        clearInterval(launchTimer);
        launchTimer = null;
    }

    launchCount = 0;

    // First rocket launches immediately

    createFirework();

    if (!animationRunning) {

        animationRunning = true;

        requestAnimationFrame(animateFireworks);

    }

    // Launch remaining rockets

    launchTimer = setInterval(() => {

        createFirework();

        launchCount++;

        if (launchCount >= 14) {

            clearInterval(launchTimer);
            launchTimer = null;

        }

    }, 350);

}


// ==========================================
// REVEAL MY WISH FUNCTION
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("JavaScript connected successfully!");

    // Initialize fireworks and audio

    initializeFireworks();
    initializeFireworkAudio();

    const wishForm = document.getElementById("wishForm");
    const nameInput = document.getElementById("name");
    const dobInput = document.getElementById("dob");
    const greetingDisplay = document.getElementById("wishMessage");

    if (!wishForm || !nameInput || !dobInput || !greetingDisplay) {

        console.error("Required HTML elements not found!");

        return;

    }


    // ==========================================
    // FORM SUBMISSION
    // ==========================================

    wishForm.addEventListener("submit", function (event) {

        event.preventDefault();

        console.log("Form submitted successfully!");

        const enteredName = nameInput.value.trim().toLowerCase();
        const enteredDOB = dobInput.value;

        if (!enteredName || !enteredDOB) {

            greetingDisplay.textContent =
                "Please enter both your name and date of birth.";

            return;

        }


        // Find matching name

        const matchedName = Object.keys(personalWishes).find(function (name) {

            return name.toLowerCase() === enteredName;

        });


        if (!matchedName) {

            greetingDisplay.textContent =
                "Sorry! Name not found. Please check your name.";

            return;

        }


        const person = personalWishes[matchedName];

        const [year, month, day] = enteredDOB.split("-");

        const formattedDOB = `${day}/${month}/${year}`;


        // ==========================================
        // CHECK DATE OF BIRTH
        // ==========================================

        if (person.dob === formattedDOB) {

            greetingDisplay.textContent = person.wish;

            // Launch fireworks and play audio together

            launchFireworks();
            playFireworkSound();

            console.log("Personalized wish displayed successfully!");

        } else {

            greetingDisplay.textContent =
                "Sorry! Date of birth does not match. Please try again.";

            console.log("Date of birth mismatch!");

        }

    });

});


// ==========================================
// END OF JAVASCRIPT
// ==========================================
```
