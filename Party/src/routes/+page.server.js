import { error } from "@sveltejs/kit";
import nodemailer from "nodemailer";
import { GMAIL_EMAIL, GMAIL_APP_PASSWORD } from "$env/static/private";

export const actions = {
	invite: async ({ request }) => {
		const formData = await request.formData();
		const guests = formData.get("guests");
		const emails = formData.get("emails");
		const title = formData.get("title");
		const date = formData.get("date");
		const location = formData.get("location");
		const message = formData.get("message");

		if (!guests || !emails || !title || !date || !location || !message) {
			return { success: false, error: "Please fill out all the inputs." };
		}

	

		const transporter = nodemailer.createTransport({
			host: "smtp.gmail.com",
			port: 465,
			secure: true,
			auth: {
				user: GMAIL_EMAIL,
				pass: GMAIL_APP_PASSWORD
			}
		});

		const mailBody = `
Einladung zur Party 

Gäste: ${guestList.join(", ")}
Titel: ${title}
Datum: ${date}
Ort: ${location}

Nachricht:
${message}
		`;

		try {
			for (const email of emailList) {
				await transporter.sendMail({
					from: GMAIL_EMAIL,
					to: email,
					subject: `Einladung: ${title}`,
					text: mailBody
				});
			}

			return { success: true };
		} catch (err) {
			console.error(err);
			return { success: false, error: "Fehler beim Senden der Einladungen." };
		}
	}
};
