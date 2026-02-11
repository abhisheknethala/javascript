function greet(msg, ...names){
    console.log(msg);
    console.log(names);
}
greet("hello","abhi","ror");

// rest operator in objects

const user = {
    fullname : 'abhi',
    role: 'associate',
    exp: 0,
    location:'india'


};

const {fullname,role,...otherDetails} = user;

console.log(fullname);
console.log(role);
console.log(otherDetails);