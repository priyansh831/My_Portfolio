// ************************ 1. TYPING ANIMATION LOGIC ************************
const textElement = document.querySelector('.typing-text');
const words = ['Web Developer !!', 'Problem Solver !!'];
const typespeed = 100;
const deletespeed = 50;
const delaybtwWords = 1500; // 1.5 seconds

let wordIndex = 0;
let charIndex = 0;
let isdeleting = false;

function typewriting() {
    let currentword = words[wordIndex];
    if (isdeleting) {
        charIndex--;
        textElement.textContent = currentword.substring(0, charIndex);
    } else {
        charIndex++;
        textElement.textContent = currentword.substring(0, charIndex);
    }
    let speed = isdeleting ? deletespeed : typespeed;

    if (!isdeleting && charIndex === currentword.length) {
        speed = delaybtwWords;
        isdeleting = true;
    } else if (isdeleting && charIndex === 0) {
        isdeleting = false;
        wordIndex++;
        // Loop back to the start
        if (wordIndex >= words.length) {
            wordIndex = 0;
        }
    }
    setTimeout(typewriting, speed);
}

document.addEventListener("DOMContentLoaded", typewriting);


// ************************ 2. PARTICLES BACKGROUND CONFIGURATION ************************
tsParticles.load({
    id: "tsparticles",
    options: {
        background: {
            color: {
                value: "#000000",
            },
        },
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800,
                },
            },
            color: {
                value: "#ff4500",
            },
            shape: {
                type: "circle",
            },
            opacity: {
                value: 0.5,
                random: false,
            },
            size: {
                value: 3,
                random: true,
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#ff4500",
                opacity: 0.4,
                width: 1,
            },
            move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out",
                bounce: false,
            },
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "grab",
                },
                onclick: {
                    enable: true,
                    mode: "push",
                },
                resize: true,
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1,
                    },
                },
                push: {
                    particles_number: 4,
                },
            },
        },
        retina_detect: true,
    },
});

// ************************ 3. SCROLLSPY LOGIC ************************
const sectionIds = ['home', 'services', 'skills', 'education', 'projects', 'contact'];

// Note: Ensure your HTML has an element with id="education" for this to work perfectly.
const navLinks = document.querySelectorAll('.navbar ul li a');

function updateActiveLink() {
    let currentSection = '';
    
    // Find the currently visible section
    sectionIds.forEach(id => {
        const section = document.getElementById(id);
        if (!section) return; // Skip if ID is missing (like 'education')

        // Offset: 80px matches the scroll-padding-top in CSS
        const offset = 80; 

        // Check if the section top is visible within the viewport
        if (section.offsetTop <= window.scrollY + offset) {
            currentSection = id; 
        }
    });

    // Apply the 'active' class to the matching link
    navLinks.forEach(link => {
        link.classList.remove('active'); 
        
        // Check if the link's href matches the ID of the current section
        if (link.getAttribute('href').substring(1) === currentSection) {
            link.classList.add('active'); 
        }
    });
}

// Attach the function to run every time the user scrolls
window.addEventListener('scroll', updateActiveLink);

// Run it once on load to highlight the Home section
document.addEventListener('DOMContentLoaded', updateActiveLink);