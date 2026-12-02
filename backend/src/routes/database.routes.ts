import {Router} from 'express'
import {addtodatabase,getfromdatabase,deletefromdatabase,changestatus,getLogsToAdminPanel} from '../controllers/database.controller'
import {chatWithAI} from '../controllers/ai.controller'

const router=Router()

router.post('/add',addtodatabase)
router.put('/change/:id',changestatus)
router.get('/requests',getfromdatabase)
router.delete('/deletefrombd/:id',deletefromdatabase)
router.post('/chat',chatWithAI)
router.get('/logs',getLogsToAdminPanel)

export default router