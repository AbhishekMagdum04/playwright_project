//you can create a constructor without creating class in javascript.
let EmpDetails = function(name,contact){
    this.name=name;
    this.contact=contact;
 
    this.getName = function(){
        return this.name;
    }
 
    this.getContact = function(){
        return this.contact;
    }
}
 
//create object for this constructor
//e
let emp1 = new EmpDetails('John',1212121212);
let emp2 = new EmpDetails('Pal', 9898989898);
console.log(emp1.getName());
console.log(emp2.getContact());
 
//**************now will use prototype************/
 
EmpDetails.prototype.getName = 'Peter';
 
EmpDetails.prototype.getEmail = 'abc@xyz.com';
 
//here we added getname function in the prototype property of EmpDetails.
//we created one more new property in prototype which is not there in constructor as
//getEmail
let emp3= new EmpDetails('Mac',3212121212);
console.log(emp3.getName());
console.log(emp3.getEmail);  //it is not there in constructor but it is in prototype