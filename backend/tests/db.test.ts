import {describe,it,expect} from 'vitest'
import {PrismaClient} from '@prisma/client'

describe('Test database',()=>{
    it('Подключение к test.db',async()=>{
        const prisma=new PrismaClient()
        try{
            await prisma.$connect()
            const result=await prisma.$queryRaw`SELECT 1`
            expect(result).toBeDefined();
            console.log('Тестовая БД подключена!')
        }finally{
            await prisma.$disconnect()
        }
    })

})