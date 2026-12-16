import {PrismaClient} from '@prisma/client'
import {Request,Response} from 'express'
import {logger} from '../utils/logger'
import {requestSchema} from '../schemas/zod.schema'

const prisma=new PrismaClient()
const token=process.env.TELEGRAM_TOKEN
const chatId=process.env.TELEGRAM_CHAT_ID
const esc=(s:string)=>
    String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
const escAttr=(s:string)=>
    String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')

const sendTelegram=async(url:string,body:any,retries=2):Promise<void>=>{
    for(let i=0;i<=retries;i++){
        try{
            const controller=new AbortController()
            const timeout=setTimeout(()=>controller.abort(),8000)
            const res=await fetch(url,{
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify(body),
                signal:controller.signal
            })
            clearTimeout(timeout)
            const data=await res.json()
            if(!res.ok||!data.ok){
                logger.error('Telegram не отправил сообщение:',data)
            }
            return
        }catch(error){
            if(i===retries){
                logger.error('Ошибка отправки в Telegram:',error)
            }else{
                await new Promise(r=>setTimeout(r,1000*(i+1)))
            }
        }
    }
}

export const addtodatabase=async(req:Request,res:Response)=>{
    try{
        const result=requestSchema.safeParse(req.body)
        if(!result.success)return res.status(400).json({error:result.error.issues[0].message})
        const {name,phone,email,message,photo}=req.body

        if(!name||!phone||!email||!message)return res.status(201).json({error:'Не хватает данных'})

        const bd=await prisma.request.create({data:{name,phone,email,message,photo:photo||null}})

        //await sendAutoReply(bd.email,name)
        if(token&&chatId){
            const esc=(s:string)=>
                String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
            const frontendUrl=process.env.FRONTEND_URL||'http://localhost:5173'
            const adminUrl=`${frontendUrl}/adminpanel?status=new`

            const lines=[
                `🔔 <b>Новая заявка</b>`,
                ``,
                `👤 <b>Имя:</b> ${esc(name)}`,
                `📞 <b>Телефон:</b> ${esc(phone)}`,
                `✉️ <b>Email:</b> ${esc(email)}`,
                ``,
                `💬 <b>Сообщение:</b>`,
                `${esc(message)}`,
            ]

            if(photo)lines.push(``,`🖼 <a href="${escAttr(photo)}">Фото к заявке</a>`)
            lines.push(``,`🔗 <a href="${escAttr(adminUrl)}">Открыть в админ-панели</a>`)
            const text=lines.join('\n')
            await sendTelegram(
                `https://api.telegram.org/bot${token}/sendMessage`,
                {chat_id:chatId,text,parse_mode:'HTML'}
            )
        }

        res.status(201).json(bd)
    }catch(error){
        logger.error(error)
        res.status(500).json({error:'Ошибка добавления заявки в базу данных'})
    }
}

export const getfromdatabase=async(req:Request,res:Response)=>{
    try{
        const status=req.query.status as string
        let database

        if(!status)database=await prisma.request.findMany()
        else database=await prisma.request.findMany({where:{status}})

        res.status(200).json(database)
    }catch(error){
        logger.error(error)
        res.status(500).json({error:'Ошибка получения запросов из базы данных'})
    }
}

export const deletefromdatabase=async(req:Request,res:Response)=>{
    try{
        const id=Number(req.params.id)
        const del=await prisma.request.delete({where:{id}})
        return res.json({success:true})
    }catch(error){
        logger.error(error)
        res.status(501).json({error:'Ошибка удаления из базы данных'})
    }
}

export const changestatus=async(req:Request,res:Response)=>{
    try{
        const id=Number(req.params.id)
        const response=await prisma.request.update({where:{id},data:{status:req.body.status}})
        
        return res.json(response)
    }catch(error){
        logger.error(error)
        res.status(501).json({error:'Ошибка изменения статуса'})
    }
}

export const getLogsToAdminPanel=async(req:Request,res:Response)=>{
    try{
        const logs=await prisma.chatLog.findMany()
        return res.json(logs)
    }catch(error){
        logger.error(error)
        return res.status(501).json({error:'Ошибка получения логов для админ панели'})
    }
}

export const exportToCSV=async(req:Request,res:Response)=>{
    try{
        const type=req.query.type as string
        let header=''
        let rows=''
        let filename

        if(type==='logs'){
            const logs=await prisma.chatLog.findMany()
            header='ID,Вопрос пользователя,Ответ ИИ,Дата\n'
            rows=logs.map(l=>{
                const question=`"${l.question.replace(/"/g,'""').replace(/[\r\n]+/g,' ')}"`
                const answer=`"${l.answer.replace(/"/g,'""').replace(/[\r\n]+/g,' ')}"`
                const date=new Date(l.createdAt).toLocaleString('ru-RU')
                return `${l.id},${question},${answer},${date}`
            }).join('\n')
            filename='logs.csv'
        }else{
            const requests=await prisma.request.findMany()
            header='ID,ИМЯ,Email,Телефон,Сообщение,Статус,Дата\n'
            rows=requests.map(r=>{
                const name=`"${r.name.replace(/"/g,'""')}"`
                const email=`"${r.email.replace(/"/g,'""')}"`
                const phone=`"${(r.phone||'').replace(/"/g,'""')}"`
                const message=`"${r.message.replace(/"/g,'""').replace(/[\r\n]+/g,' ')}"`
                const date=new Date(r.createdAt).toLocaleString('ru-RU')
                return `${r.id},${name},${email},${phone},${message},${r.status},${date}`
            }).join('\n')
            filename='requests.csv'
        }

        res.setHeader('Content-Type','text/csv; charset=utf-8-sig')
        res.setHeader('Content-Disposition',`attachment; filename="${filename}"`)
        res.send('\uFEFF'+header+rows)
    }catch(error){
        logger.error(error)
        res.status(501).json({error:'Ошибка экспорта'})
    }
}

export const pingDatabase=async(_req:Request,res:Response)=>{
    try{
        await prisma.$queryRaw`SELECT 1`
        res.json({ok:true})
    }catch(error:any){
        console.error('PING ERROR:',error?.message||String(error))
        res.status(500).json({ok:false,error:error?.message||String(error)})
    }
}