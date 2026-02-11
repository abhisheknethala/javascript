const person={
    fullname:'abhi',
    lastname:'nethala',
    age:20
}
console.log(person);
const person1 = new Object({
     fullname:'abhi',
    lastname:'nethala',
    age:20
})
console.log(person1);

const person2 = {
 firstname:'abhi',
    lastname:'nethala',
    age:20,
    roy : function(){
        return this.firstname+" " +this.lastname;
    }
}
console.log(person2.age);
console.log(person2.roy());