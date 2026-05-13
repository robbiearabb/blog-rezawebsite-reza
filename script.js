// ===============================
// WEBSITE PRIBADI - REZA ARAFAH
// FILE JAVASCRIPT
// ===============================

// Efek navbar saat scroll
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "rgba(2, 6, 23, 0.95)";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.4)";
    } else {
        header.style.background = "rgba(15, 23, 42, 0.9)";
        header.style.boxShadow = "none";
    }
});

// Animasi muncul saat scroll
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", revealCards);

function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < triggerBottom) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}

// Style awal card
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.8s ease";
});

// Jalankan pertama kali
revealCards();

// Typing Effect
const text = "Selamat Datang di Website Reza Arafah";
const typingElement = document.querySelector(".hero-content h1");

let index = 0;

function typingText() {
    if (index < text.length) {
        typingElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typingText, 80);
    }
}

// Kosongkan dulu tulisan
typingElement.innerHTML = "";

// Jalankan efek typing
typingText();

// Tombol Hubungi Saya
const button = document.querySelector(".btn");

button.addEventListener("click", function (e) {
    alert("Terima kasih telah mengunjungi website Reza Arafah!");
});

// Efek smooth muncul section
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", showSections);

function showSections() {
    const trigger = window.innerHeight * 0.8;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < trigger) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
}

// Style awal section
sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = "all 1s ease";
});

showSections();