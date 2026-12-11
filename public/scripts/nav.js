const mobNavTl = gsap.timeline({
    paused: true
})

mobNavTl.to(".mobNavContainer", {
    x: "0%",
    opacity: 1,
    duration: 0.5,
    ease: "power3.out"
})

mobNavTl.from(".mobNavContainer ul li", {
    x: 40,
    opacity: 0,
    stagger: 0.1,
    duration: 0.3
}, "-=0.2")


document.querySelector(".navMenu").addEventListener("click", () => {
    mobNavTl.play()
})

document.querySelector(".mobNavClose").addEventListener("click", () => {
    mobNavTl.reverse()
})