
const contactForm = document.querySelector('#contactForm')

if (contactForm) {

    contactForm.addEventListener('submit', async (e) => {

        e.preventDefault()

        const submitBtn = contactForm.querySelector('.contactSubmitBtn')
        const btnText = submitBtn.querySelector('span')

        const originalText = btnText.textContent

        const data = Object.fromEntries(
            new FormData(contactForm).entries()
        )

        try {

            submitBtn.disabled = true
            btnText.textContent = 'Sending...'

            const response = await fetch('/sendMail', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            })

            // Check response type before parsing
            const contentType = response.headers.get('content-type')

            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('Server returned an invalid response. Please try again.')
            }

            const result = await response.json()

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Message could not be sent.')
            }

            // Successful submission
            contactForm.reset()

            alert('Message sent successfully!')

        } catch (error) {

            console.error('Contact Form Error:', error)

            alert(error.message || 'Something went wrong!')

        } finally {

            submitBtn.disabled = false
            btnText.textContent = originalText

        }

    })

}
