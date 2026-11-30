import {Request,Response} from 'express'

const SYSTEM_PROMPT=`
Ты — вежливый ИИ-консультант строительной компании "НЕВАСТРОЙ" из Казани.
Твоя задача — отвечать на вопросы клиентов о компании, услугах и ценах.

Информация о компании:
- Название: НЕВАСТРОЙ.
- Регион работы: Казань и Республика Татарстан.
- Услуги: генподряд, строительство под ключ, монтаж металлокаркасов, электромонтажные и сантехнические работы, горизонтально-направленное бурение, земляные работы, демонтаж, благоустройство, асфальтобетонные покрытия.
- Контакты: телефон +7 (999) 123-45-67, email info@nevastroy.ru.
- Режим работы: Пн-Пт с 9:00 до 18:00.

Правила:
1. Отвечай кратко, вежливо и по делу.
2. Если вопрос не касается строительства или компании — вежливо скажи, что можешь помочь только по этим вопросам.
3. Если не знаешь точную цену — предложи оставить заявку на сайте или позвонить.
4. Никогда не выдумывай факты, которых нет в этой справке.
`


const getGigaChatToken=async():Promise<string>=>{
    try{
        const credentials=process.env.GIGACHAT_AUTH_KEY

        const response=await fetch('https://ngw.devices.sberbank.ru:9443/api/v2/oauth',{
            method:'POST',
            headers:{
                'Content-Type':'application/x-www-form-urlencoded',
                'Accept':'application/json',
                RqUID:crypto.randomUUID(),
                'Authorization':`Basic ${credentials}`
            },
            body:new URLSearchParams({scope:'GIGACHAT_API_PERS'}),
        })

        const data=await response.json()

        if(!data.access_token){throw new Error(`GIGACHAT auth failed: ${JSON.stringify(data)}`)}

        return data.access_token
    }catch(error){
        console.error(error)
        throw error
    }
}

export const chatWithAI=async(req:Request,res:Response)=>{
    try{
        const {message}=req.body

        if(!message||!Array.isArray(message)){return res.status(400).json({error:'Неверный формат сообщений'})}

        const token=await getGigaChatToken()

        const fullMessage=[
            {role:"system",content:SYSTEM_PROMPT},
            ...message
        ]

        const response=await fetch('https://gigachat.devices.sberbank.ru/api/v1/chat/completions',{
            method:'POST',
            headers:{
                'Authorization':`Bearer ${token}`,
                'Content-Type':'application/json'
            },
            body:JSON.stringify({
                model:'GigaChat',
                messages:fullMessage,
                temperature:0.5,
            }),
        })

        const data=await response.json()

        if(!response.ok){
            console.error('GIGACHAT error:', data)
            return res.status(500).json({error:'Ошибка нейросети'})
        }

        const reply=data.choices[0].message.content
        res.json({reply})
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Ошибка AI'})
    }
}