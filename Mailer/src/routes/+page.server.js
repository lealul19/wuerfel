import { error } from "@sveltejs/kit";

import nodemailer from 'nodemailer';
import { GMAIL_EMAIL, GMAIL_APP_PASSWORD } from '$env/static/private';

export const actions = {
    contact: async ({ request }) => {

        const formData = await request.formData();
        const name = formData.get('name');
        const message = formData.get('message');
        console.log(name, message);

        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
                user: GMAIL_EMAIL,
                pass: GMAIL_APP_PASSWORD
            }
        });

        const mailOptions = {
            from: GMAIL_EMAIL,
            to: 'LeaLul19@htl-shkoder.com',
            replyTo: GMAIL_EMAIL,
            subject: `Contact Form Submission from ${name}`,
            text: `
           
Hello Lea!
${name} sent you a message:

${message}
            `
        };

        if (!message || !name) {
            return {
                success: false,
                error: 'Please fill out all fields!'
            };
        }

        await transporter.sendMail(mailOptions);

        return {
            success: true
        };
    }
};
