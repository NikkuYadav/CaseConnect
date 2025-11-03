export const contactTemplate = (data) => {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; background-color: #f9f9f9; padding: 20px;">
      <div style="max-width: 650px; margin: auto; background: #ffffff; border: 1px solid #e5e5e5; border-radius: 6px; overflow: hidden;">
        
        <!-- Header -->
        <div style="background:#000000; padding: 20px; text-align: center; color: white;">
          <h1 style="margin: 0; font-size: 20px; letter-spacing: 1px;">Rai & Rai Legal Associates</h1>
          <p style="margin: 5px 0 0; font-size: 14px;">New Contact Submission</p>
        </div>

        <!-- Body -->
        <div style="padding: 25px;">
          <p style="font-size: 15px;">Dear Pulok,</p>
          <p style="font-size: 15px;">You have received a new inquiry through the <b>Rai & Rai</b> website. The details are as follows:</p>

          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; background: #f7f7f7; font-weight: bold;"> Name</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${data.name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; background: #f7f7f7; font-weight: bold;">Title</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${data.title}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; background: #f7f7f7; font-weight: bold;">Email</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${data.email}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; background: #f7f7f7; font-weight: bold;">Phone</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${data.phone}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; background: #f7f7f7; font-weight: bold;">Address</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${data.address}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; background: #f7f7f7; font-weight: bold;">Message</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${data.description}</td>
            </tr>
          </table>

          <p style="margin-top: 25px; font-size: 15px;">Kind regards,<br><b>Rai & Rai Legal Associates</b></p>
        </div>

        <!-- Footer -->
        <div style="background: #f5f5f5; padding: 12px; text-align: center; font-size: 12px; color: #777; border-top: 1px solid #e5e5e5;">
          This is an automated notification from the Rai & Rai website. Please do not reply to this email.
        </div>

      </div>
    </div>
  `;
};
