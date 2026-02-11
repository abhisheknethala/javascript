let myPromise = new Promise((resolve,reject)=>{

    setTimeout(()=>{

        const success=false;
        if(success){
            resolve("operation is succesful");
        }else{
            reject(new Error("operation is failed"));
        }
    },1000);
});
myPromise
.then((result) => {
    console.log("result");
})
.catch((error) =>{
    console.error(error.message);
})
.finally(()=>{
    console.log("promise settled");
})