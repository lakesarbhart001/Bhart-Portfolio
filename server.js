require('dotenv').config()
const express = require('express')
const app = express()
const path = require('path')
const port = process.env.PORT
const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index')
})
app.post('/sendMail', async (req, res) => {
    try {
        const name = req.body.name?.trim();
        const subject = req.body.subject?.trim();
        const message = req.body.message?.trim();
        const email = req.body.email?.trim();

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid emailaddress.'
            });
        }

        const { data, error } = await resend.emails.send({
            from: 'Bhart Portfolio <onboarding@resend.dev>',
            to: [process.env.EMAIL_USER],
            // replyTo: email,
            subject: `Portfolio Contact: ${subject}`,
            text: `
Name: ${name}
Email: ${email}

Message:
${message}
            `
        });

        if (error) {
            console.error('Resend error:', error);
            return res.status(500).json({
                success: false,
                message: 'Unable to send your message. Please try again.'
            });
        }

        console.log('Email sent successfully:', data.id);

        res.status(200).json({
            success: true,
            message: 'Your message has been sent successfully!'
        });

    } catch (error) {
        console.error('Email sending error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to send your message. Please try again.'
        });
    }
});

app.get('/projects', (req, res) => {
    res.render('projects')
})

app.get('/thankyou', (req, res) => {
    res.render('thankyou')
})
app.get('/test-page', (req, res) => {
    res.send('Route is working!')
})

app.listen(port || 3000, "0.0.0.0", () => {
    console.log('sab theek hai broo!!!')
})
// hello guys kaise ho tum sab