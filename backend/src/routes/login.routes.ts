import {Router} from 'express'
import {login} from '../controllers/login.controller'

const router=Router()

/**
* @swagger
* /login:
*   post:
*     summary: Авторизация администратора
*     tags: [Авторизация]
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             properties:
*               name:
*                 type: string
*               password:
*                 type: string
*     responses:
*       200:
*         description: Успешный вход (возвращает токен)
*       401:
*         description: Неверный логин или пароль
*/
router.post('/login', login)
router.post('/',login)

export default router