/* --- TYPING EFFECT --- */
const words = ["Web Developer", "Freelancer", "Tech Enthusiast"];
let i = 0;
let timer;

function typeEffect() {
    const word = words[i % words.length];
    const typingElement = document.querySelector('.typing-text');
    let currentText = typingElement.textContent;

    if (!typingElement.classList.contains('deleting')) {
        typingElement.textContent = word.substring(0, currentText.length + 1);
        if (typingElement.textContent === word) {
            typingElement.classList.add('deleting');
            timer = setTimeout(typeEffect, 2000);
        } else {
            timer = setTimeout(typeEffect, 150);
        }
    } else {
        typingElement.textContent = word.substring(0, currentText.length - 1);
        if (typingElement.textContent === '') {
            typingElement.classList.remove('deleting');
            i++;
            timer = setTimeout(typeEffect, 500);
        } else {
            timer = setTimeout(typeEffect, 100);
        }
    }
}

/* --- MAGIC CURSOR LOGIC --- */
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", function(e) {
    const posX = e.clientX;
    const posY = e.clientY;

    if (cursorDot) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
    }
    if (cursorOutline) {
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    }
});

/* --- INITIALIZATION & INTERACTIVITY --- */
document.addEventListener('DOMContentLoaded', () => {
    typeEffect();

    // Scroll Animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // Cursor Hover Effects (Includes certificate-card)
    const hoverables = document.querySelectorAll('a, button, .skill-card, .project-card, .certificate-card, .logo, input, textarea');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursorOutline) {
                cursorOutline.style.width = "60px";
                cursorOutline.style.height = "60px";
                cursorOutline.style.backgroundColor = "rgba(0, 217, 255, 0.1)";
            }
        });
        el.addEventListener('mouseleave', () => {
            if (cursorOutline) {
                cursorOutline.style.width = "30px";
                cursorOutline.style.height = "30px";
                cursorOutline.style.backgroundColor = "transparent";
            }
        });
    });

    /* --- THE 3D TILT LOGIC --- */
    const cards = document.querySelectorAll('.project-card, .skill-card, .certificate-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation (Max 15 degrees)
            const xRotation = -1 * ((y - rect.height / 2) / rect.height * 15);
            const yRotation = (x - rect.width / 2) / rect.width * 15;

            // Apply the 3D transform
            card.style.transform = `perspective(1000px) scale(1.05) rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            // Reset to flat state
            card.style.transform = 'perspective(1000px) scale(1) rotateX(0) rotateY(0)';
            card.style.transition = 'transform 0.5s ease';
        });

        // Remove transition on mouseenter to prevent lag
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });
});

/* --- INTRO ANIMATION LOGIC --- */
const intro = document.getElementById('intro-overlay');

if (intro) {
    if (sessionStorage.getItem('portfolioVisited')) {
        intro.style.display = 'none';
    } else {
        setTimeout(() => {
            intro.classList.add('loaded');
            sessionStorage.setItem('portfolioVisited', 'true');
        }, 4500);
    }
}

/* --- IMAGE MODAL LOGIC (New Addition) --- */
function openModal(imageSrc, captionText) {
    const modal = document.getElementById("imageViewer");
    const modalImg = document.getElementById("fullImage");
    const caption = document.getElementById("caption");
    
    modal.style.display = "block";
    modalImg.src = imageSrc;
    caption.innerHTML = captionText;
    
    // Hide cursor for better viewing experience
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");
    if(cursorDot) cursorDot.style.display = 'none';
    if(cursorOutline) cursorOutline.style.display = 'none';
}

function closeModal() {
    const modal = document.getElementById("imageViewer");
    modal.style.display = "none";
    
    // Bring back cursor
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");
    if(cursorDot) cursorDot.style.display = 'block';
    if(cursorOutline) cursorOutline.style.display = 'block';
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});