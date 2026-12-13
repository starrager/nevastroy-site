import { PrismaClient } from '@prisma/client'
import {Request,Response} from 'express'
import jwt from 'jsonwebtoken'
import {logger} from '../utils/logger'
import  bcrypt from 'bcrypt'
import {loginSchema} from '../schemas/zod.schema'

const prisma=new PrismaClient()
const SECRET_KEY=process.env.SECRET_KEY||'ur-secret-key'

export const login=async(req:Request,res:Response)=>{
    try{
        const result=loginSchema.safeParse(req.body)
        if(!result.success)return res.status(400).json({error:result.error.issues[0].message})
        const {login,password}=req.body

        const admin=await prisma.admin.findFirst({
            where:{
                login:login
            }
        })

        if(!admin)return res.status(401).json({error:'Неверный логин или пароль'})

        const isValidPassword=await bcrypt.compare(password,admin.password)

        if(!isValidPassword){
            return res.status(401).json({error:'Неверный логин или пароль'})
        }
            
        const token=jwt.sign(
            {id:admin.id,login:admin.login},
            SECRET_KEY,
            {expiresIn:'24h'}
        )
        
        return res.json({token})
    }catch(error){
        logger.error(error)
        res.status(501).json({error:error})
    }
}