import express from 'express'
import fs from 'fs'
import controller from '../controllers/newsController.js'
import access from '../middlewares/access.js'

const router = express.Router()

// router.use(access)

router.get('/',access.checkAuth)

// ...
export default router