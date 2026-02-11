console.log("start");
setTimeout(()=>{
    console.log("asynchoronize function end (after 2 seconds)");
},2000
);
const add=(a,b)=>
    a+b;
console.log(add(2,3));
console.log("end");