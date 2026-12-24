
const nodeMailer = require('nodemailer');

const sendMail = async (to, subject, text)=>{
  try{
    const transporter = nodeMailer.createTransport({
      service: 'Email',
      auth: {
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS 
      }
    });
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      text
    };
    await transporter.sendMail(mailOptions);
  }
  catch(err){
    console.log('Error sending Email:', err);
  }
};

module.exports=sendMail;