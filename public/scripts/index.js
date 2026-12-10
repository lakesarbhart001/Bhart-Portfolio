
// =====================================================
// NAVBAR SCROLL ANIMATION
// =====================================================

let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY) {
        gsap.to("nav", {
            height: 0,
            opacity: 0,
            duration: 0.3,
            overwrite: "auto"
        });
    } else if (currentScrollY < lastScrollY) {
        gsap.to("nav", {
            height: "8vh",
            opacity: 1,
            duration: 0.3,
            overwrite: "auto"
        });
    }

    lastScrollY = currentScrollY;
});


// =====================================================
// CURSOR
// =====================================================

const cursor = document.querySelector(".cursor");
const icursor = document.querySelector(".innerCursor");
const defaultCursorImage = document.querySelector(".defaultCursor");

window.addEventListener("mousemove", (dets) => {

    if (cursor) {
        gsap.to(cursor, {
            opacity: 1,
            duration: 0.35,
            x: dets.clientX,
            y: dets.clientY
        });
    }

    if (defaultCursorImage) {
        gsap.to(defaultCursorImage, {
            opacity: 1,
            duration: 0,
            x: dets.clientX,
            y: dets.clientY
        });
    }
});


// =====================================================
// ABOUT IMAGE HOVER EFFECT
// =====================================================

const myImg = document.querySelector(".aboutImg img");

if (myImg) {

    myImg.addEventListener("mouseenter", () => {

        gsap.to([cursor, icursor].filter(Boolean), {
            boxShadow: "0 0 8px 2px gold",
            border: "2px solid gold",
            duration: 0.5
        });

    });

    myImg.addEventListener("mouseleave", () => {

        gsap.to([cursor, icursor].filter(Boolean), {
            boxShadow: "0 0 8px 2px transparent",
            border: "2px solid var(--cursor-ring-color)",
            duration: 0.5
        });

    });

}


// =====================================================
// CURSOR LEAVE WINDOW
// =====================================================

window.addEventListener("mouseleave", () => {

    gsap.to([icursor, defaultCursorImage].filter(Boolean), {
        opacity: 0,
        duration: 0.35
    });

});

window.addEventListener("mouseenter", () => {

    gsap.to([icursor, defaultCursorImage].filter(Boolean), {
        opacity: 1,
        duration: 0.25
    });

});


// =====================================================
// CURSOR CLICK EFFECT
// =====================================================

window.addEventListener("click", () => {

    if (!cursor) return;

    gsap.killTweensOf(cursor);

    gsap.set(cursor, {
        scale: 1,
        opacity: 1,
        border: "2px solid var(--cursor-ring-color)",
        boxShadow: "inset 0 0 0 0 transparent"
    });

    if (icursor) {
        gsap.set(icursor, {
            scale: 1,
            opacity: 1,
            border: "2px solid var(--cursor-ring-color)"
        });
    }

    gsap.to(cursor, {
        scale: 0.8,
        duration: 0.1,
        repeat: 1,
        yoyo: true,
        overwrite: "auto",
        ease: "power1.out",
        boxShadow: "inset 0 0 8px 5px var(--cursor-ring-color)"
    });

});


// =====================================================
// SCROLL TRIGGER PLUGIN
// =====================================================

gsap.registerPlugin(ScrollTrigger);


// =====================================================
// GO TO TOP BUTTON
// =====================================================

ScrollTrigger.create({

    trigger: ".main",
    start: "top top",
    end: "bottom top",

    onLeave: () => {

        gsap.to(".goToTop", {
            opacity: 0.7,
            duration: 0.25,
            ease: "power2.out"
        });

        gsap.to(".funElementsBtn", {
            x: "-100%",
            overwrite: "auto"
        });

    },

    onEnterBack: () => {

        gsap.to(".goToTop", {
            opacity: 0,
            duration: 0.25
        });

        gsap.to(".funElementsBtn", {
            x: "100%",
            overwrite: "auto"
        });

    }

});


// =====================================================
// FUN ELEMENTS PANEL
// =====================================================

const funBtn = document.querySelector(".funElementsBtn");
const closeFunBtn = document.querySelector(".funCloseBtn");

if (funBtn) {

    funBtn.addEventListener("click", () => {

        gsap.to(".funElementsContainer", {
            x: "0%",
            ease: "sine.in",
            duration: 0.5
        });

    });

}

if (closeFunBtn) {

    closeFunBtn.addEventListener("click", () => {

        gsap.to(".funElementsContainer", {
            x: "100%",
            ease: "sine.out",
            duration: 0.5
        });

    });

}


// =====================================================
// AVAILABILITY ANIMATION
// =====================================================

gsap.to(".availability p", {
    y: -6,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});


// =====================================================
// CODE BOX FLOAT ANIMATION
// =====================================================

gsap.to(".code", {
    y: 6,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});


// =====================================================
// SCROLL INSTRUCTION ANIMATION
// =====================================================

gsap.from(".scrollInstruction", {
    y: -5,
    yoyo: true,
    repeat: -1,
    duration: 1,
    color: "#cccccce8",
    ease: "power3.inOut"
});


// =====================================================
// HERO LOGO LETTER ANIMATION
// =====================================================

const logo = document.querySelector(".leftNav h1");

if (logo) {

    const logoText = logo.textContent;
    const splitText = logoText.split("");

    let clutter = "";

    splitText.forEach((letter) => {
        clutter += `<span class="splitLetter">${letter}</span>`;
    });

    logo.innerHTML = clutter;

}


// =====================================================
// HERO TIMELINE
// =====================================================

const tl = gsap.timeline();

const heroAnimation = () => {

    tl.from(".splitLetter", {
        opacity: 0,
        y: -50,
        duration: 0.15,
        stagger: 0.1,
        ease: "power1.in",
    });

    tl.from(".centerNav", {
        opacity: 0,
        duration: 0.1,
        stagger: 0.75
    });

    tl.from(".centerNav ul li", {
        opacity: 0,
        y: 35,
        duration: 0.1,
        stagger: 0.15
    });

    tl.from(".letsTalk", {
        opacity: 0,
        y: -20,
        scale: 0,
        duration: 0.25
    });

    // tl.from(".letsTalk i", {
    //     opacity: 0,
    //     x: 50,
    //     duration: 0.25
    // }, "<");

    tl.from(".heading h1 span", {
        opacity: 0,
        stagger: 0.1,
        x: -200,
        ease: "power.out"
    });

    tl.from(".code", {
        opacity: 0,
        x: 100
    });

    tl.from(".codeLines span", {
        opacity: 0,
        stagger: 0.05,
        duration: 0.25
    });

    tl.from(".introPara", {
        opacity: 0,
        duration: 0.15,
        ease: "power1.out"
    }, "<");

    tl.from(".mainBtns", {
        opacity: 0,
        y: 50,
        stagger: -0.5,
        duration: 0.25
    }, "<+=1");

    tl.from(".availability", {
        opacity: 0,
        x: 250
    }, "<");

};

heroAnimation();


// =====================================================
// ABOUT SECTION ANIMATION
// =====================================================

const abtTl = gsap.timeline({

    scrollTrigger: {
        trigger: ".aboutSection",
        // scroller: "body",
        start: "top 60%",
        end: "+=-100% -100%",
        scrub: 1,
        pin: false,
        markers: false
    }

});

// abtTl.to(".aboutScrollInstruction", {
//     opacity: 0,
//     y: -25
// });

abtTl.to(".scrollInstruction", {
    opacity: 0,
    color: "#ffffff",
    y: -25,
    ease: "none"
});

abtTl.from(".leftAbout .sectionIntro", {
    opacity: 0,
    y: -50,
    ease: "none"
}, "<");

abtTl.from(".sectionHeading", {
    opacity: 0,
    x: -200,
    ease: "none"
});

abtTl.from(".aboutIntro h2", {
    opacity: 0,
    x: -150,
    ease: "none"
});

abtTl.from(".aboutIntro p", {
    stagger: 0.25,
    opacity: 0,
    y: 50,
    ease: "none"
});

abtTl.from(".aboutImg img", {
    y: 50,
    opacity: 0,
    filter: "blur(15px)",
    ease: "none",
    duration: 4
});

abtTl.from(".abtGreenLine", {
    opacity: 0,
    x: -20,
    ease: "none"
});

abtTl.from(".instaBtn", {
    opacity: 0,
    x: 20,
    ease: "none"
});

abtTl.from(".bottomAboutSec", {
    height: 0,
    opacity: 0
});

abtTl.from(".aboutHighlight", {
    y: -50,
    opacity: 0,
    stagger: 1
});

//=========Contact Section animations========//



// =====================================================
// SKILLS SECTION ANIMATION
// =====================================================
function skillsAnimation() {

    const mm = gsap.matchMedia();

    // Desktop and tablet
    mm.add("(min-width: 601px)", () => {

        const skillTl = gsap.timeline({
            scrollTrigger: {
                trigger: "#skills",
                start: "top top",
                end: "+=500%",
                pin: true,
                scrub: 2,
                markers: false
            }
        });

        skillTl.to(".skillScrollInstruction", {
            opacity: 0,
            y: -25
        });

        skillTl.from(".leftSkills .sectionIntro", {
            opacity: 0,
            y: -25
        });

        skillTl.from(".leftSkills .skillHeading", {
            opacity: 0,
            x: -60
        }, "<");

        skillTl.from(".skillsCard", {
            y: "100vh",
            rotate: 10,
            stagger: 2,
            duration: 2
        });

    });

    // Mobile
    mm.add("(max-width: 600px)", () => {

        gsap.from(".skillsCard", {
            y: 40,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6,
            ease: "power2.out",

            scrollTrigger: {
                trigger: ".scrollingSkills",
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });

    });

}

skillsAnimation();


// ===========================//
// contact and footer
// ===========================//


gsap.registerPlugin(ScrollTrigger);


/* =====================================
   CONTACT SECTION
===================================== */

const contactSection = document.querySelector(".contactSection");

if (contactSection) {

    const contactTL = gsap.timeline({
        scrollTrigger: {
            trigger: contactSection,
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    });

    // LEFT SIDE
    contactTL.fromTo(
        [
            ".contactBadge",
            ".contactHeading h2",
            ".contactHeading > p",
            ".contactDetails h3"
        ],
        {
            y: 25,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.45,
            stagger: 0.07,
            ease: "power3.out"
        }
    );

    // CONTACT CARDS
    contactTL.fromTo(
        ".contactList",
        {
            x: -20,
            autoAlpha: 0
        },
        {
            x: 0,
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.07,
            ease: "power3.out"
        },
        "-=0.15"
    );

    // CONTACT TAGLINE
    contactTL.fromTo(
        ".contactTagLine",
        {
            y: 15,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            ease: "power3.out"
        },
        "-=0.1"
    );


    // RIGHT SIDE
    contactTL.fromTo(
        [
            ".formEyebrow",
            ".contactFormHeading h3",
            ".contactFormHeading > p"
        ],
        {
            y: 20,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.07,
            ease: "power3.out"
        },
        "<"
    );


    // FORM LABELS + INPUTS
    contactTL.fromTo(
        ".contactForm .formGroup",
        {
            y: 18,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.07,
            ease: "power3.out"
        },
        "-=0.1"
    );


    // SUBMIT BUTTON
    contactTL.fromTo(
        ".contactSubmitBtn",
        {
            y: 15,
            scale: 0.97,
            autoAlpha: 0
        },
        {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.4,
            ease: "power3.out"
        },
        "-=0.1"
    );


    // FORM FOOTER
    contactTL.fromTo(
        ".contactFormFooter p",
        {
            y: 10,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.35,
            stagger: 0.06,
            ease: "power3.out"
        },
        "-=0.1"
    );

}



/* =====================================
   FOOTER SECTION
===================================== */

const footerSection = document.querySelector(".mainFooter");

if (footerSection) {

    const footerTL = gsap.timeline({
        scrollTrigger: {
            trigger: footerSection,
            start: "top 90%",
            toggleActions: "play none none reverse"
        }
    });


    // BRAND
    footerTL.fromTo(
        ".footerBrand > *",
        {
            y: 20,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.07,
            ease: "power3.out"
        }
    );


    // EXPLORE LINKS
    footerTL.fromTo(
        ".footerLinks > *",
        {
            y: 18,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.35,
            stagger: 0.05,
            ease: "power3.out"
        },
        "-=0.2"
    );


    // SOCIAL LINKS
    footerTL.fromTo(
        ".footerSocial > *",
        {
            y: 18,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.35,
            stagger: 0.05,
            ease: "power3.out"
        },
        "-=0.2"
    );


    // FOOTER BOTTOM
    footerTL.fromTo(
        ".footerBottom > *",
        {
            y: 12,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.35,
            stagger: 0.06,
            ease: "power3.out"
        },
        "-=0.1"
    );

}


/* REFRESH */
window.addEventListener("load", () => {
    ScrollTrigger.refresh();
});


/* =========================================
   REFRESH SCROLLTRIGGER POSITIONS
========================================= */

window.addEventListener("load", () => {
    ScrollTrigger.refresh();
});


// =====================================================
// CURSOR COLOR CUSTOMIZATION
// =====================================================

const presetColors = [
    "#A78BFA",
    "#60A5FA",
    "#F472B6",
    "#34D399",
    "#FACC15",
    "#FFFFFF",
    "#FF7043",
    "#00E5FF"
];

const presetContainer = document.querySelector(".presetColors");
const colorPicker = document.querySelector("#cursorColorPicker");


// Render preset colors

if (presetContainer) {

    presetContainer.innerHTML = presetColors.map((color) => {

        return `
            <button
                class="colorPresent"
                data-color="${color}"
                style="background-color: ${color}"
                type="button">
            </button>
        `;

    }).join("");

}


// Apply and save cursor color

function updateCursorColor(color) {

    if (!/^#[0-9A-Fa-f]{6}$/.test(color)) return;

    document.documentElement.style.setProperty(
        "--cursor-ring-color",
        color
    );

    if (colorPicker) {
        colorPicker.value = color;
    }

    localStorage.setItem("cursorRingColor", color);

}


// Preset color click

if (presetContainer) {

    presetContainer.addEventListener("click", (e) => {

        const button = e.target.closest(".colorPresent");

        if (!button) return;

        updateCursorColor(button.dataset.color);

    });

}


// Manual color selection

if (colorPicker) {

    colorPicker.addEventListener("input", (e) => {

        updateCursorColor(e.target.value);

    });

}


// Restore saved color

const savedColor = localStorage.getItem("cursorRingColor");

if (savedColor) {
    updateCursorColor(savedColor);
}


// =====================================================
// CURSOR IMAGE CUSTOMIZATION
// =====================================================

const cursorImages = [

    {
        src: " /media/images/cursors/cursor-1.svg"
    },
    {
        src: " /media/images/cursors/cursor-2.svg"
    },
    {
        src: " /media/images/cursors/cursor-3.svg"
    },
    {
        src: " /media/images/cursors/cursor-4.svg"
    },
    {
        src: " /media/images/cursors/cursor-5.svg"
    },
    {
        src: " /media/images/cursors/cursor-6.svg"
    },
    {
        src: " /media/images/cursors/cursor-7.svg"
    },
    {
        src: " /media/images/cursors/cursor-8.svg"
    },
    {
        src: " /media/images/cursors/cursor-9.svg"
    },
    {
        src: " /media/images/cursors/cursor-10.svg"
    },
    {
        src: " /media/images/cursors/cursor-11.svg"
    },
    {
        src: " /media/images/cursors/cursor-12.svg"
    },
    {
        src: " /media/images/cursors/cursor-13.svg"
    },
    {
        src: " /media/images/cursors/cursor-14.svg"
    },
    {
        src: " /media/images/cursors/cursor-15.svg"
    },
    {
        src: " /media/images/cursors/cursor-16.svg"
    },
    {
        src: " /media/images/cursors/cursor-17.svg"
    },
    {
        src: " /media/images/cursors/cursor-18.svg"
    },
    {
        src: " /media/images/cursors/cursor-19.svg"
    },
    {
        src: " /media/images/cursors/cursor-20.svg"
    },
    {
        src: " /media/images/cursors/cursor-21.svg"
    },
    {
        src: " /media/images/cursors/cursor-22.svg"
    },
    {
        src: " /media/images/cursors/cursor-23.svg"
    },
    {
        src: " /media/images/cursors/cursor-24.svg"
    },
    {
        src: " /media/images/cursors/cursor-25.svg"
    },
    {
        src: " /media/images/cursors/cursor-26.svg"
    },
    {
        src: " /media/images/cursors/cursor-27.svg"
    },

];

const cursorImagesContainer = document.querySelector(".cursorImagesContainer");


// Render cursor images

if (cursorImagesContainer) {

    cursorImagesContainer.innerHTML = cursorImages.map((cursor, index) => {

        return `
            <div class="cursorOption" data-index="${index}">
                <img src="${cursor.src}" alt="${cursor.name}">
            </div>
        `;

    }).join("");

}


// Restore saved cursor

const savedCursor = localStorage.getItem("selectedCursor");

if (savedCursor && defaultCursorImage) {
    defaultCursorImage.src = savedCursor;
}


// Activate selected cursor

function activateCursor(src) {

    if (!cursorImagesContainer) return;

    const index = cursorImages.findIndex(
        cursor => cursor.src === src
    );

    cursorImagesContainer.querySelectorAll(".cursorOption").forEach((option) => {
        option.classList.remove("active");
    });

    if (index !== -1) {

        cursorImagesContainer.querySelectorAll(".cursorOption")[index]
            ?.classList.add("active");

    }

}


if (defaultCursorImage) {
    activateCursor(defaultCursorImage.getAttribute("src"));
}


// Cursor selection

if (cursorImagesContainer && defaultCursorImage) {

    cursorImagesContainer.addEventListener("click", (e) => {

        const selectedCursor = e.target.closest(".cursorOption");

        if (!selectedCursor) return;

        const index = Number(selectedCursor.dataset.index);
        const selectedImage = cursorImages[index];

        if (!selectedImage) return;

        defaultCursorImage.src = selectedImage.src;

        localStorage.setItem(
            "selectedCursor",
            selectedImage.src
        );

        activateCursor(selectedImage.src);

    });

}
