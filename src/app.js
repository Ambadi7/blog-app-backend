import express from 'express'
import cookieParser from "cookie-parser"
import cors from "cors"
import morgan from "morgan"
import authenticationRoutes from './routes/authenticationRoutes.js'
import blogRoutes from './routes/blogRoutes.js'
import crypto from "crypto"

const app = express()
app.use(cors({
  origin: 'https://a-blog-app-a.netlify.app', // allow your frontend origin
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true // if using cookies or authentication headers
}));
app.use(cors()) // interact with frontend backend
app.use(cookieParser()) // setup cookie
app.use(morgan()) // logs requst errors and more to console
app.use(express.json()) // Instructing the app to accept the data in json format

//Generate secret key
// const key = crypto.randomBytes(64).toString("hex")
// console.log(key)
app.use("/api/auth",authenticationRoutes)
app.use("/api/blogs",blogRoutes)

app.get("/",(req,res)=>{
    res.send("<h1>helloworld</h1>")
})

export default app