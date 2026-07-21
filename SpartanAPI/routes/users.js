import express from "express";
import fs from "fs";
import bcrypt from "bcrypt";
import { randomUUID } from "crypto";
import controller from '../controllers/userController.js'
import access from '../middlewares/access.js'

const router = express.Router();
    
// router.use((req,res,next) => {
//     console.log('=================New user requset=================');
//     console.log("Method:",req.method);
//     console.log("Date:",new Date().toLocaleString());
//     console.log("Body:",req.body);
//     console.log("Parameter",req.params);
//     console.log("User-Agent",req["user-agent"]);
//     console.log("IP:",req.ip);
//     console.log("URL:",req.url);
//     console.log('==================================================\n\n');
//     next()
    
// })

router.get("/",controller.getAllUser);

router.get("/:id",controller.getOneUser );

router.post("/register",controller.register);

router.post("/login",controller.login);

router.delete('/delete',
    access.checkAuth,
    controller.removeUser
);

export default router;
