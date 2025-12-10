const express=require("express")
const app=express()

let counter = 0;
setInterval(()=>counter++, 3000)


// Server does NOT respond immediately. Instead, it waits until something changes, then sends a response

// for res.json(...) =>express does: write JSON,set status 200, close HTTP response internally
app.get("/long-polling", (req,res)=>{
    const curr=counter

    const timer=setInterval(()=>{
        if(counter!==curr){
            clearInterval(timer);
            res.json({counter})
        }
    },300)
})

app.listen(3000, ()=>console.log("long polling server started"))


// HTTP request → wait → HTTP response → closed