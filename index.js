// TYPING EFFECT
const text = "hello guys I am Anuj kumar";
let index = 0;
const heroText = document.getElementById("heroText");

function typeEffect() {
    if(index < text.length) {
        heroText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 120);
    }
}

heroText.innerHTML = "";
typeEffect();

// FADE IN ON SCROLL (all fade elements including cards)
const faders = document.querySelectorAll('.fade');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });

faders.forEach(fade => observer.observe(fade));
