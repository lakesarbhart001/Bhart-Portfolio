require('dotenv').config()
const express = require('express')
const app = express()
const path = require('path')
const port = process.env.PORT
const mail = require('nodemailer')

const transporter = mail.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})
transporter.verify((err, success) => {
    if (err) {
        console.log("email connection Failed", err)
    }
    else {
        console.log('connection successfull')
    }
})

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index')
})
app.post('/sendMail', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `portfolio Contact: ${subject}`,
            text: `
    name:${name}
    email:${email}
    message:
    ${message}
    `
        })
        res.status(200).json({
            success: true,
            message: 'your Message has been sent Successfully'
        })

    } catch (error) {
        console.error('email sending error', error);
        res.status(500).json({
            success: false,
            message: 'unable to sent your message. Please try again'
        })
    }
})

app.get('/projects',(req,res)=>{
    res.render('projects')
})

app.listen(port || 3000, "0.0.0.0", () => {
    console.log('sab theek hai broo!!!')
})