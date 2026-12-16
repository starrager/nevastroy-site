import {Router} from 'express'
import {addtodatabase,getfromdatabase,deletefromdatabase,changestatus,getLogsToAdminPanel,exportToCSV,pingDatabase} from '../controllers/database.controller'
import {chatWithAI} from '../controllers/ai.controller'
import {middleware} from '../middleware/middleware'
import multer from 'multer'
import {uploadPhoto} from '../controllers/upload.controller'

const router=Router()
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:30*1024*1024}})


/**
* @swagger
* /api/ping:
*   get:
*     summary: Проверка доступности БД (keep-alive)
*     tags: [Служебные]
*     responses:
*       200:
*         description: БД доступна
*         content:
*           application/json:
*             schema:
*               type: object
*               properties:
*                 ok:
*                   type: boolean
*                   example: true
*       500:
*         description: БД недоступна
*/
router.get('/ping',pingDatabase)

/**
* @swagger
* /api/upload-photo:
*   post:
*     summary: Загрузить фото к заявке
*     tags: [Заявки]
*     requestBody:
*       required: true
*       content:
*         multipart/form-data:
*           schema:
*             type: object
*             properties:
*               image:
*                 type: string
*                 format: binary
*     responses:
*       200:
*         description: Фото загружено, возвращён URL
*         content:
*           application/json:
*             schema:
*               type: object
*               properties:
*                 url:
*                   type: string
*                   example: https://i.ibb.co/.../request.png
*       400:
*         description: Файл не передан
*       500:
*         description: Ошибка загрузки в imgBB
*/
router.post('/upload-photo',upload.single('image'),uploadPhoto)

/**
* @swagger
* /api/add:
*   post:
*     summary: Создать новую заявку
*     tags: [Заявки]
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             properties:
*               name:
*                 type: string
*               email:
*                 type: string
*               phone:
*                 type: string
*               message:
*                 type: string
*     responses:
*       201:
*         description: Заявка создана
*       400:
*         description: Ошибка валидации
*/
router.post('/add', addtodatabase)

/**
* @swagger
* /api/change/{id}:
*   put:
*     summary: Изменить статус заявки (отправить в архив)
*     tags: [Заявки]
*     security:
*       - bearerAuth: []
*     parameters:
*       - in: path
*         name: id
*         required: true
*         schema:
*           type: integer
*         description: ID заявки
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             properties:
*               status:
*                 type: string
*                 enum: ['new', 'archived', 'done']
*                 example: 'archived'
*     responses:
*       200:
*         description: Статус изменён
*       401:
*         description: Нет доступа (нет токена)
*       404:
*         description: Заявка не найдена
*/
router.put('/change/:id',middleware,changestatus)

/**
* @swagger
* /api/requests:
*   get:
*     summary: Получить список заявок
*     tags: [Заявки]
*     security:
*       - bearerAuth: []
*     parameters:
*       - in: query
*         name: choice
*         schema:
*           type: string
*           enum: ['1', '2']
*         description: '1 - активные, 2 - архив'
*     responses:
*       200:
*         description: Список заявок
*       401:
*         description: Нет токена
*/
router.get('/requests',middleware,getfromdatabase)

/**
* @swagger
* /api/deletefrombd/{id}:
*   delete:
*     summary: Удалить заявку по ID
*     tags: [Заявки]
*     security:
*       - bearerAuth: []
*     parameters:
*       - in: path
*         name: id
*         required: true
*         schema:
*           type: integer
*         description: ID заявки
*     responses:
*       200:
*         description: Заявка удалена
*       401:
*         description: Нет доступа (нет токена)
*       404:
*         description: Заявка не найдена
*/
router.delete('/deletefrombd/:id',middleware,deletefromdatabase)

/**
* @swagger
* /api/chat:
*   post:
*     summary: Отправить сообщение ИИ-консультанту
*     tags: [ИИ-чат]
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             properties:
*               message:
*                 type: string
*     responses:
*       200:
*         description: Ответ ИИ
*       400:
*         description: Ошибка валидации
*/
router.post('/chat',chatWithAI)

/**
* @swagger
* /api/logs:
*   get:
*     summary: Получить логи ИИ-чата
*     tags: [Логи]
*     security:
*       - bearerAuth: []
*     responses:
*       200:
*         description: Список логов
*       401:
*         description: Нет доступа
*/
router.get('/logs',middleware,getLogsToAdminPanel)

/**
* @swagger
* /api/export:
*   get:
*     summary: Экспорт всех заявок в CSV
*     tags: [Заявки]
*     security:
*       - bearerAuth: []
*     responses:
*       200:
*         description: CSV-файл с заявками
*         content:
*           text/csv:
*             schema:
*               type: string
*       401:
*         description: Нет доступа (нет токена)
*/
router.get('/export',middleware,exportToCSV)

export default router