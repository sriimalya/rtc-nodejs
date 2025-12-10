const socket=new WebSocket("ws://localhost:3000/")

socket.onopen= ()=>{
    console.log("connected")
}

socket.onmessage = e => console.log("server says:", e.data)

setTimeout(() => {
    socket.send("hello")    
}, 1000);