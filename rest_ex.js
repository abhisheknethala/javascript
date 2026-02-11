// before rest operator
const arr=[1,2,3,4,5];

const first = arr[0];
const rest=arr.slice(1);

console.log("first element:" , first);
console.log("rest of the elements:" , rest);

// after the rest operator// const[parts] = [full array]
const [first1, ...rest1] = [1,2,3,4,5];
console.log("first element:", first1);
console.log("remaining array:" , rest1);

// function with rest

function sum(...numbers){
    let total=0;
    for(let n of numbers){
        total +=n;
    }
    return total;
}

console.log(sum(1,2,3));
console.log(sum(4,5,6,7));