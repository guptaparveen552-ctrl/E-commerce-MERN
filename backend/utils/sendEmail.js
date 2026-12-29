
const nodeMailer = require('nodemailer');

const sendMail = async (to, subject, text)=>{
  const transporter = nodeMailer.createTransport({
    host: 'smtp.gmail.com',
port: 587,
secure: false,
requireTLS: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    text
  };
  await transporter.sendMail(mailOptions);
};

module.exports=sendMail;