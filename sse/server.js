const express=require("express")
const app=express()


// for sse: content-type should be event-stream, connection should be alive, and response should not end(no res.end)

app.get("/sse", (req,res)=>{
    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")

    setInterval(()=>{
        res.write(`data: ${new Date().toISOString()}\n\n`)
    },1000)

    req.on("close", ()=>{
        clearInterval(timer)
    })
})

app.listen(3000, ()=>console.log("sse server started"))


// "close" fires when the client disconnects (e.g., user closes the browser tab, or network drops).

// At that point, the TCP connection is already closed from the client side.

// Calling res.end() would be pointless because there’s no connection to write to anymore.

// Trying to call res.end() could even throw an error if the socket is already gone.

// HTTP request → HTTP response stays open → server keeps writing → never closed