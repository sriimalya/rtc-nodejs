(async function poll (){
    const data=await fetch("http://localhost:3000/long-polling").then(res=>res.json())
    console.log(data)
    poll();
})();

