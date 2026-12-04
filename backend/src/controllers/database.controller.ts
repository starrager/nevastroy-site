import {PrismaClient} from '@prisma/client'
import {Request,Response} from 'express'
import {logger} from '../utils/logger'

const prisma=new PrismaClient()
const token=process.env.TELEGRAM_TOKEN
const chatId=process.env.TELEGRAM_CHAT_ID

export const addtodatabase=async(req:Request,res:Response)=>{
    try{
        const {name,phone,email,message}=req.body

        if(!name||!phone||!email||!message)return res.status(201).json({error:'Не хватает данных'})

        const bd=await prisma.request.create({data:{name,phone,email,message}})
        
        if(token&&chatId){
            const text=`🔔 Новая заявка!
        Имя: ${name}
        Телефон: ${phone}
        Email: ${email}
        Сообщение: ${message}`
        
            try{
                const tgResponse=await fetch(
                    `https://api.telegram.org/bot${token}/sendMessage`,
                    {
                        method:'POST',
                        headers:{
                            'Content-Type':'application/json'
                        },
                        body:JSON.stringify({
                            chat_id:chatId,
                            text:text
                        })
                    }
                )
        
                const tgData=await tgResponse.json()
        
                if (!tgResponse.ok||!tgData.ok){
                    logger.error('Telegram не отправил сообщение:',tgData)
                }
        
            }catch(error){
                logger.error('Ошибка отправки в Telegram:',error)
            }
        }

        res.status(201).json(bd)
    }catch(error){
        logger.error(error)
        res.status(500).json({error:'Ошибка добавления заявки в базу данных'})
    }
}

export const getfromdatabase=async(req:Request,res:Response)=>{
    try{
        const choice=req.query.choice as string

        if(choice==='2'){
            const database=await prisma.request.findMany({where:{status:'archived'}})
            res.status(200).json(database)
        }
        else if(choice==='1'){
            const database=await prisma.request.findMany({where:{status:{not:'archived'}}})
            res.status(200).json(database)
        }
        
    }catch(error){
        logger.error(error)
        res.status(500).json({error:'Ошибка получения запросов из базы данных'})
    }
}

export const deletefromdatabase=async(req:Request,res:Response)=>{
    try{
        const id=Number(req.params.id)
        const del=await prisma.request.delete({where:{id}})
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