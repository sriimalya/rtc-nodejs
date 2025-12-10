// client requests every 3 sec (even if no new data)

setInterval(()=>{
    fetch("http://localhost:3000/short-polling")
    .then(res=>res.json())
    .then(console.log);
},3000);