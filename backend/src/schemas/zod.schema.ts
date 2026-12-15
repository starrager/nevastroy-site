import e from 'express'
import {z} from 'zod'

export const chatSchema=z.object({
    message:z.string().min(1,'Сообщение не может быть пустым').max(100,'Сообщение не может быть слишком длинным')
})

export const loginSchema=z.object({
    login:z.string().min(1,'Введите логин'),
    password:z.string().min(1,'Введите пароль')
})

export const requestSchema=z.object({
    name:z.string().min(1,'Введите имя'),
    email:z.string().min(1,'Введите email'),
    phone:z.string().min(1,'Введите номер телефона'),
    photo:z.string().url().optional().or(z.literal('')).or(z.null()),
    message:z.string().min(1,'Введите сообщение').max(500,'Сообщение слишком длинное.')
})