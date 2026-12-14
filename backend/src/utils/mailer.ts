import nodemailer from "nodemailer"
import dotenv from 'dotenv'
import {Resend} from "resend"

const resend=new Resend(process.env.RESEND_API_KEY)

dotenv.config()

const transporter=nodemailer.createTransport({
    host:process.env.SMTP_HOST,
    port:Number(process.env.SMTP_PORT),
    secure:true,
    auth:{
        user:process.env.SMTP_USER,
        pass:process.env.SMTP_PASS
    }
})

export const sendAutoReply=async(email:string,name:string)=>{
    try{
        await resend.emails.send({
            from:`"НЕВАСТРОЙ" <${process.env.SMTP_USER}>`,
            to:email,
            subject:'Ваша заявка принята',
            html:`
                <h2>Здравствуйте, ${name}!</h2>
                <p>Спасибо за заявку. Мы получили её и уже обрабатываем.</p>
                <p>Наш менеджер свяжется с вами в ближайшее время.</p>
                <br>
                <p>С уважением,<br>Команда НЕВАСТРОЙ</p>
            `
        })
        console.log(`Автоответ отправлен на ${email}`)
    }catch(error){
        console.error('Ошибка отправки автоответа на почту: ',error)
    }
}