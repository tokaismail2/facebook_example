const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  
    try {
        // Create reusable transporter object using SMTP
       const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USERNAME, 
    pass: process.env.EMAIL_PASSWORD, 
  },
   tls: {
    rejectUnauthorized: false,
  },
        });

        // Email options
        const mailOptions = {
            from: process.env.FROM_EMAIL,
            to: options.to,
            subject: options.subject,
            text: options.message,
        };

        // Send the email
        await transporter.sendMail(mailOptions);
        console.log(`Email sent to ${options.to}`);
    } catch (error) {
        console.error(" Failed to send email:", error);
        throw new Error("Email sending failed");
    }
};



module.exports = { sendEmail };
