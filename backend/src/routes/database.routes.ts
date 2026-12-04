import {Router} from 'express'
import {addtodatabase,getfromdatabase,deletefromdatabase,changestatus,getLogsToAdminPanel} from '../controllers/database.controller'
import {chatWithAI} from '../controllers/ai.controller'
import {middleware} from '../middleware/middleware'

const router=Router()

router.post('/add',addtodatabase)
router.put('/change/:id',middleware,changestatus)
router.get('/requests',middleware,getfromdatabase)
router.delete('/deletefrombd/:id',middleware,deletefromdatabase)
router.post('/chat',chatWithAI)
router.get('/logs',middleware,getLogsToAdminPanel)

export default router