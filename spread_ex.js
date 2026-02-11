const arr = [1,2,3];
console.log("original array:" , arr);

// before spread operator

const newarr = [5,6,arr[0],arr[1],arr[2]];
console.log("new array( before spread operator):", newarr);

// after spread operator

const newarr1 = [5,6, ...arr];
console.log("new array (after spread operator):" , newarr1);

// combining two arrays
const abhi_arr=[1,2];
const roy_arr=[3,4];
const combined = [...abhi_arr, ...roy_arr];
console.log("comnbined array:" , combined);

//unpack an array of values into function parameters.
function sum(a,b,c) {
    return a+b+c;
}

const num =[1,2,3];
const result= sum(...num);
console.log("result of sum:", result);