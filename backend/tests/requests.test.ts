import {describe,it,expect,beforeAll,afterAll} from 'vitest'
import request from 'supertest'
import app from '../src/server'
import {PrismaClient} from '@prisma/client'

const prisma=new PrismaClient()

describe('Авторизация ',()=>{

    beforeAll(async()=>{
        await prisma.admin.deleteMany()

        const bcrypt=require('bcrypt')
        const hash=await bcrypt.hash('admin',10)
        await prisma.admin.create({
            data:{login:'admin',password:hash}
        })
    })

    afterAll(async()=>{
        await prisma.$disconnect()
    })

    it('Успешная авторизация',async()=>{
        const login=await request(app).post('/login').send({
            login:'admin',
            password:'admin'
        })
        expect(login.status).toBe(200)
        expect(login.body).toHaveProperty('token')
    })

    it('Неверный пароль',async()=>{
        const login=await request(app).post('/login').send({
            login:'admin',
            password:'wrong'
        })
        expect(login.status).toBe(401)
        expect(login.body).not.toHaveProperty('token')
    })

    it('Пустые поля',async()=>{
        const login=await request(app).post('/login').send({
            login:null,
            password:null
        })
        expect(login.status).toBe(400)
    })
})