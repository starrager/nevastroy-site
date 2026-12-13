import {describe,it,expect,beforeAll,afterAll,beforeEach} from 'vitest'
import request from 'supertest'
import app from '../src/server'
import {PrismaClient} from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma=new PrismaClient()
let token=''

describe('Заявки ',()=>{

    beforeAll(async()=>{
        await prisma.admin.deleteMany()
        await prisma.request.deleteMany()

        const hash=await bcrypt.hash('admin',10)
        await prisma.admin.create({
            data:{login:'admin',password:hash}
        })
        const loginRes=await request(app).post('/login').send({
            login:"admin",
            password:'admin'
        })
        token=loginRes.body.token
    })

    beforeEach(async()=>{
        await prisma.request.deleteMany()
    })

    afterAll(async()=>{
        await prisma.$disconnect()
    })

    it('Создание заявки (успех)',async()=>{
        const res=await request(app).post('/api/add').send({
            name:'Иван',
            email:'ivan1@gmail.com',
            phone:'+79345678911',
            message:'Нужен дом'
        })
        expect(res.status).toBe(201)
        expect(res.body).toHaveProperty('id')
    })

    it('Создание заявки (ошибка валидации)',async()=>{
        const res=await request(app).post('/api/add').send({
            name:'Иван',
            message:'Нужен дом'
        })
        expect(res.status).toBe(400)
    })

    it('Получение заявок без токена',async()=>{
        const res=await request(app).get('/api/requests')
        expect(res.status).toBe(401)
    })

    it('Получение заявок (с токеном)',async()=>{
        await prisma.request.create({data:{name:'test',email:'test123@gmail.com',phone:'+79333333333',message:'test',status:'new'}})
        const res=await request(app).get('/api/requests').set('Authorization',`Bearer ${token}`)
        expect(res.status).toBe(200)
        expect(res.body.length).toBeGreaterThan(0)
    })

    it('Изменение статуса (c токеном)',async()=>{
        const req=await prisma.request.create({data:{name:'test',email:'test123@gmail.com',phone:'+79333333333',message:'test',status:'new'}})
        const res=await request(app).put(`/api/change/${req.id}`).set('Authorization', `Bearer ${token}`).send({status:'completed'})
        expect(res.status).toBe(200)
        expect(res.body.status).toBe('completed')
    })

    it('Изменение статуса (без токеном)',async()=>{
        const req=await prisma.request.create({data:{name:'test',email:'test123@gmail.com',phone:'+79333333333',message:'test',status:'new'}})
        const res=await request(app).put(`/api/change/${req.id}`).send({status:'completed'})
        expect(res.status).toBe(401)
    })

    it('Удаление заявки (с токеном)',async()=>{
        const req=await prisma.request.create({data:{name:'test',email:'test123@gmail.com',phone:'+79333333333',message:'test',status:'new'}})
        const res=await request(app).delete(`/api/deletefrombd/${req.id}`).set('Authorization', `Bearer ${token}`)
        expect(res.status).toBe(200)
        const deleted=await prisma.request.findUnique({where:{id:req.id}})
        expect(deleted).toBeNull()
    })

    it('Удаление заявки (без токена)',async()=>{
        const req=await prisma.request.create({data:{name:'test',email:'test123@gmail.com',phone:'+79333333333',message:'test',status:'new'}})
        const res=await request(app).delete(`/api/deletefrombd/${req.id}`)
        expect(res.status).toBe(401)
    })

    it('Экспорт CSV (с токеном)',async()=>{
        const res=await request(app).get('/api/export?type=requests').set('Authorization', `Bearer ${token}`)
        expect(res.status).toBe(200)
        expect(res.header['content-type']).toContain('text/csv')
    })

    it('Экспорт CSV (без токена)',async()=>{
        const res=await request(app).get('/api/export?type=requests')
        expect(res.status).toBe(401)
    })
})