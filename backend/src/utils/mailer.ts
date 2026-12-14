import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: true,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

export const sendAutoReply = async (email: string, name: string) => {
    try {
        const info = await transporter.sendMail({
            from: `"НЕВАСТРОЙ" <${process.env.SMTP_USER}>`,
            to: email,
            subject: "Ваша заявка принята",
            html: `
                <h2>Здравствуйте, ${name}!</h2>
                <p>Спасибо за заявку. Мы получили её и уже обрабатываем.</p>
                <p>Наш менеджер свяжется с вами в ближайшее время.</p>
                <br>
                <p>С уважением,<br>Команда НЕВАСТРОЙ</p>
            `
        });

        console.log("Письмо отправлено:", info.messageId);
    } catch (error) {
        console.error("Ошибка отправки:", error);
    }
};
