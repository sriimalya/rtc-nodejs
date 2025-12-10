// EventSource is a built-in browser API for Server-Sent Events (SSE).
const {EventSource} = require("eventsource");
const sse = new EventSource("http://localhost:3000/sse");
sse.onmessage=(msg)=>{
    console.log("event: ", msg.data)
}

sse.onerror=(err)=>{
    console.log("sse err: ", err)
}