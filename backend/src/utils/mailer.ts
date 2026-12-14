import nodemailer from "nodemailer"
import dotenv from 'dotenv'
import {Resend} from "resend"

const resend=new Resend(process.env.RESEND_API_KEY)

export const sendAutoReply=async(email:string,name:string)=>{
    try{
        console.log('🔑 RESEND KEY:',process.env.RESEND_API_KEY);
        await resend.emails.send({
            from:'onboarding@resend.dev',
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
        console.log('RESEND_API_KEY length:', process.env.RESEND_API_KEY?.length);
    }catch(error){
        console.error('Ошибка отправки автоответа на почту: ',error)
    }
}