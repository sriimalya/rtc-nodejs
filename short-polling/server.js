const express=require("express")
const app=express()

let counter=0;
setInterval(()=>counter++, 1000)

// server always replies immediately
app.get("/short-polling", (req,res)=>{ 
    res.json({counter})
})

app.listen(3000, ()=>console.log("short polling server"))


// HTTP request → HTTP response → closed