// ex1
async function hello(params) {
    return "hello"
}
async function showMessage(params) {
    const message = await hello();
    console.log(message + "abhi");
}
showMessage();

// ex2

function getdata(){
    return new Promise((resolve,reject)=> {
        setTimeout(()=>{
            resolve("data received");
        },2000);



    });
}
async function showData(params) {
    console.log("fetching data");

    const res = await getdata();
    console.log(res); 
}
showData();