import { WebSocketServer } from "ws";
import { prismaClient } from "@repo/db/dbClient"

const wss = new WebSocketServer({port: 3001})

wss.on("connection", async function connection(ws){
    await prismaClient.user.create({
        data:{
            username: Math.random().toString(),
            password: Math.random().toString()
        }
    })

    ws.send("hi you are connected to the web socker server")
})