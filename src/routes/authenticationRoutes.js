import express from "express"
import { login, logOut, signUp } from "../controllers/authControllers.js"

const router = express.Router()

router.post("/register",signUp)
router.post("/login",login)
router.post("/logout",logOut)

export default router