import express, { type NextFunction, type Request, type Response } from "express"
import { usersTable } from "../db/schema";
import { db } from "../db";
import { eq } from "drizzle-orm";
import {createHmac, randomBytes} from "node:crypto"


export const userSignUp =async (req : Request, res : Response, next: NextFunction)=>{
    const {name, email, password}= req.body

    const userExit  = await db.select({
        email : usersTable.email
    }).from(usersTable).where(eq(usersTable.email, email))

    if(userExit.length!==0){
        return res.status(400).json({
            message : "email is already taken"
        })
    }
    const salt = randomBytes(256).toString("hex")
    const hash = createHmac("sha256", salt).update(password).digest('hex')

    const [newUser] =await db.insert(usersTable).values({
        name,
        email,
        password : hash,
        salt
    }).returning({
        id : usersTable.id
    })
    return res.status(200).json({message : "user account created",
        id : newUser!.id
    })

}

// export const userLogIn = (res: Request, res: Response, next: NextFunction) => {

// };

