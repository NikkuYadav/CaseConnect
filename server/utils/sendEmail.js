import nodemailer from "nodemailer";

export const sendEmail = async (to, subject, htmlContent) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MY_EMAIL, 
        pass: process.env.MY_EMAIL_PASSWORD 
      }
    });

    await transporter.sendMail({
      from: `"Website Contact" <${process.env.MY_EMAIL}>`,
      to,
      subject,
      html: htmlContent
    });

    console.log("Email sent successfully to", to);
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};
