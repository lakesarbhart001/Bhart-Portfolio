
const contactForm = document.querySelector('#contactForm')

if (contactForm) {

    contactForm.addEventListener('submit', () => {

        const submitBtn = contactForm.querySelector('.contactSubmitBtn')
        const btnText = submitBtn.querySelector('span')

        submitBtn.disabled = true
        btnText.textContent = 'Sending...'

    })

}
