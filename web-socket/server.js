const WebSocket=require("ws")
const server=new WebSocket.Server({port:3000})

server.on("connection", socket=>{
    console.log("client connected")
    socket.on("message", msg=>{
        console.log("received:", msg);
        server.clients.forEach(client=>client.send(msg))
    })
})


// HTTP request → Upgrade header → protocol change → HTTP ends → raw TCP bi-directional socket