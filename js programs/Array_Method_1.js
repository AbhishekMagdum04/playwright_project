const fruits = ['mango', 'orange','banana'];
console.log(fruits);

//array length method
let size = fruits.length;
console.log(size);

//array tostring method
let fruitnames = fruits.toString();
console.log(fruitnames);

//array join method 
let joinfruit = fruits.join('*');
console.log(joinfruit);

//array pop method removes last element
let numbers = ['51','22','93','47','89'];
console.log(numbers);
numbers.pop();
console.log(numbers);

//array shift method add new element at the end 
numbers.push('100');
console.log(numbers);

//array shift method removes first array element and shifts all other to a lower index
let mynum = ['11','92','3','34','65'];
console.log(mynum);

//just to check what value shift method returns will take it in variable.

//it should return the shiftout value

let shiftval = mynum.shift();
 console.log(mynum);
 console.log(shiftval);


 //Array unshift method adds new element at begining and unshifts all.
 //this method returns new array length

 let a1 = ['1','2','3','4','5','6'];
 console.log(a1);
 let reval =a1.unshift('25');
 console.log(a1);
 console.log(reval);