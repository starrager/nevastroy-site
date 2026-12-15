import {Request,Response} from 'express'
import {logger} from '../utils/logger'

export const uploadPhoto=async(req:Request,res:Response)=>{
    try{
        if(!req.file)return res.status(400).json({error:'Файл не загружен.'})

        const base64=req.file.buffer.toString('base64')

        const form=new FormData()
        form.append('image',base64)
        form.append('name',`request_${Date.now()}`)

        const response=await fetch(
            `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
            {method:'POST',body:form}
        )

        const data=await response.json()

        if(!data.success){return res.status(500).json({error:'Ошибка загрузки в imgbb',details:data})}
        return res.json({url:data.data.url})
    }catch(error){
        logger.error(error)
        return res.status(500).json({error:'Ошибка выгрузки фото.'})
    }
}