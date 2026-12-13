import {vi,describe,it,expect,beforeAll,afterAll,beforeEach} from 'vitest'
import request from 'supertest'
import app from '../src/server'

vi.mock('../src/controllers/ai.controller',async(importOriginal)=>{
    const actual=await importOriginal<typeof import('../src/controllers/ai.controller')>()
    return{
        ...actual,sendTelegramMessage:vi.fn().mockResolvedValue(undefined)
    }
})

describe('AI chat',()=>{

    it('Ошибка пустое сообщение',async()=>{
        const res=await request(app).post('/api/chat').send({message:''})
        expect(res.status).toBe(400)
        expect(res.body).toHaveProperty('error')
    })

    it('Ошибка сообщение не является строкой (передан массив)',async()=>{
        const res=await request(app).post('/api/chat').send({message:['привет','как дела?']})
        expect(res.status).toBe(400)
    })

    it('Ошибка сообщение отсутствует в теле запроса',async()=>{
        const res=await request(app).post('/api/chat').send({})
        expect(res.status).toBe(400)
    })

    it('Ошибка слишком длинное сообщение (>500)',async()=>{
        const longMessage='a'.repeat(501)
        const res=await request(app).post('/api/chat').send({message:longMessage})
        expect(res.status).toBe(400)
        expect(res.body.error).toContain('длин')
    })

    // it('Ошибка rate limit (слишком много запросов подряд)',async()=>{
    //     for(let i=0;i<12;i++){
    //         const res=await request(app).post('/api/chat').send({message:'привет'})
    //         if(i>=10)expect(res.status).toBe(429)
    //     }
    // })
    
})