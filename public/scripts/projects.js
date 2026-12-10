const fullstackProjects = [
    {
        heading: 'Bakery Website',
        imagePath: '/media/images/projectsImages/bakery.png',
        githubLink: 'https://github.com/lakesarbhart001/Bakery-website',
    },
    {
        heading: 'Authentication System',
        imagePath: '/media/images/projectsImages/auth.png',
        githubLink: 'https://github.com/lakesarbhart001/session-based-authentication',
    },
]

const apiIntegrationProjects = [
    {
        heading: 'Weather App',
        imagePath: '/media/images/projectsImages/weatherApp.png',
        githubLink: 'https://github.com/lakesarbhart001/Weather-App',
    }
]
const frontendProjects = [
    {
        heading: 'Task Manager',
        imagePath: '/media/images/projectsImages/taskmanager.png',
        githubLink: 'https://github.com/lakesarbhart001/Task-Manager',
    },
    {
        heading: 'Music App',
        imagePath: '/media/images/projectsImages/musicapp.png',
        githubLink: 'https://github.com/lakesarbhart001/Music-App',
    },
]


const fsProjectRow = document.querySelector(".fsProjectRow")

fullstackProjects.forEach((e) => {
    fsProjectRow.insertAdjacentHTML("beforeend", `
        <div class="fullstackProjectItem PI">
                        <h3>${e.heading}</h3>
                        <div class="projectImgContainer">
                            <img src="${e.imagePath}" alt="${e.imagePath}">
                        </div>
                        <a class="PIGithubBtn" href="${e.githubLink}" target="_blank"><i class="fa-brands fa-github"></i> GitHub</a>
            </div>
        `)
})

const feProjectRow = document.querySelector(".feProjectRow")

frontendProjects.forEach((e) => {
    feProjectRow.insertAdjacentHTML("beforeend", `
        <div class="fullstackProjectItem PI">
                        <h3>${e.heading}</h3>
                        <div class="projectImgContainer">
                            <img src="${e.imagePath}" alt="${e.imagePath}">
                        </div>
                        <a class="PIGithubBtn" href="${e.githubLink}" target="_blank"><i class="fa-brands fa-github"></i> GitHub</a>
            </div>
        `)
})

const apiProjectRow = document.querySelector(".apiProjectRow")

apiIntegrationProjects.forEach((e) => {
    apiProjectRow.insertAdjacentHTML("beforeend", `
        <div class="fullstackProjectItem PI">
                        <h3>${e.heading}</h3>
                        <div class="projectImgContainer">
                            <img src="${e.imagePath}" alt="${e.imagePath}">
                        </div>
                        <a class="PIGithubBtn" href="${e.githubLink}" target="_blank"><i class="fa-brands fa-github"></i> GitHub</a>
            </div>
        `)
})



// ================================================//
//=======================GSAP======================//


gsap.registerPlugin(ScrollTrigger);

// ======================================
// 1. SELECTORS
// ======================================

const projectHero = document.querySelector(".projectHero");
const heroHeading = document.querySelector(".leftPMain h1");
const heroButtons = gsap.utils.toArray(".projectHeroCTABtn");

const heroGraphics = document.querySelector(".rightPMain");
const gear = document.querySelector(".pMainGear");
const orbit = document.querySelector(".orbit");

const projectSections = gsap.utils.toArray(".projectsContainer");

// ======================================
// 2. HERO ENTRANCE ANIMATION
// ======================================

const heroTL = gsap.timeline({
    defaults: {
        ease: "power3.out"
    }
});

heroTL
    .from(heroHeading, {
        y: 100,
        opacity: 0,
        duration: 1.1
    })
    .from(heroButtons, {
        y: 45,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        stagger: 0.2
    }, "-=0.5")
    .from(heroGraphics, {
        scale: 0.75,
        opacity: 0,
        rotation: -8,
        duration: 1.2
    }, "-=0.9");

// ======================================
// 3. GEAR ROTATION
// ======================================

gsap.to(gear, {
    rotation: 360,
    duration: 35,
    repeat: -1,
    ease: "none"
});

// ======================================
// 4. ORBIT FLOAT ANIMATION
// ======================================

gsap.to(orbit, {
    y: -20,
    rotation: 7,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

// ======================================
// 5. HERO SCROLL PARALLAX
// ======================================

gsap.timeline({
    scrollTrigger: {
        trigger: projectHero,
        start: "top top",
        end: "bottom top",
        scrub: 1
    }
})
.to(".leftPMain", {
    y: -80,
    opacity: 0.2,
    ease: "none"
}, 0)
.to(heroGraphics, {
    y: 130,
    scale: 0.85,
    opacity: 0.25,
    ease: "none"
}, 0);

// ======================================
// 6. PROJECT CATEGORY ANIMATIONS
// ======================================

projectSections.forEach((section) => {

    const heading = section.querySelector("h2");
    const headingIcon = heading?.querySelector("i");

    const cards = gsap.utils.toArray(
        section.querySelectorAll(".PI")
    );

    // Category heading reveal
    gsap.from(heading, {
        y: 65,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            once: true
        }
    });

    // Heading icon animation
    if (headingIcon) {
        gsap.from(headingIcon, {
            rotation: -90,
            scale: 0.4,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: heading,
                start: "top 88%",
                once: true
            }
        });
    }

    // Project cards reveal
    if (cards.length) {
        gsap.from(cards, {
            y: 85,
            opacity: 0,
            scale: 0.94,
            duration: 0.9,
            stagger: 0.18,
            ease: "power3.out",
            scrollTrigger: {
                trigger: cards[0],
                start: "top 88%",
                once: true
            }
        });
    }

    // Project images reveal
    cards.forEach((card) => {

        const imageContainer = card.querySelector(".projectImgContainer");
        const image = card.querySelector(".projectImgContainer img");

        if (imageContainer && image) {

            gsap.from(image, {
                scale: 1.2,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    once: true
                }
            });

        }

    });

});

// ======================================
// 7. PROJECT CARD HOVER ANIMATIONS
// ======================================

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    document.querySelectorAll(".PI").forEach((card) => {

        const image = card.querySelector(".projectImgContainer img");
        const githubBtn = card.querySelector(".PIGithubBtn i");

        card.addEventListener("mouseenter", () => {

            gsap.to(card, {
                y: -9,
                duration: 0.35,
                ease: "power2.out"
            });

            if (image) {
                gsap.to(image, {
                    scale: 1.07,
                    duration: 0.5,
                    ease: "power2.out"
                });
            }

            if (githubBtn) {
                gsap.to(githubBtn, {
                    x: 5,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }

        });

        card.addEventListener("mouseleave", () => {

            gsap.to(card, {
                y: 0,
                duration: 0.4,
                ease: "power2.out"
            });

            if (image) {
                gsap.to(image, {
                    scale: 1,
                    duration: 0.5,
                    ease: "power2.out"
                });
            }

            if (githubBtn) {
                gsap.to(githubBtn, {
                    x: 0,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }

        });

    });

}

// ======================================
// 8. HERO CTA HOVER ANIMATIONS
// ======================================

// if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

//     heroButtons.forEach((button, index) => {

//         const icon = button.querySelector("i");

//         const hoverTL = gsap.timeline({
//             paused: true
//         });

//         hoverTL.to(button, {
//             scale: 1.025,
//             duration: 0.25,
//             ease: "power2.out"
//         }, 0);

//         if (icon) {

//             if (index === 0) {
//                 hoverTL.to(icon, {
//                     y: 5,
//                     scale: 1.2,
//                     duration: 0.25,
//                     ease: "power2.out"
//                 }, 0);
//             } else {
//                 hoverTL.to(icon, {
//                     x: 5,
//                     rotation: -8,
//                     duration: 0.25,
//                     ease: "power2.out"
//                 }, 0);
//             }

//         }

//         button.addEventListener("mouseenter", () => hoverTL.play());
//         button.addEventListener("mouseleave", () => hoverTL.reverse());

//     });

// }

// ======================================
// 9. REFRESH SCROLLTRIGGER
// ======================================

window.addEventListener("load", () => {
    ScrollTrigger.refresh();
});
