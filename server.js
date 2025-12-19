const data=new Promise((resolve,reject)=>{
    const a =false;
    if(a){
        resolve("promise resolved")

    }
    else{
        reject("promise rejected")
    }
})
data.then((message)=>{
    console.log(message)}).catch(()=>{
        console.log("error")
    })