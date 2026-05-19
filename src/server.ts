import express, { type Application } from "express"

const app : Application = express()
const PORT= process.env.PORT ?? 8000


app.listen(PORT, ()=> console.log(`server is running at port : ${PORT}`))


