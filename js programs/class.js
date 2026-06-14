class Student{
    //creating a method/function

    setDetails(name, rollno){
        this.name = name;
        this.rollno = rollno;
    }
}
 
let stu1 = new Student();
stu1.setDetails('John',23);
console.log(stu1.name);
console.log(stu1.rollno);

let stu2 = new Student();
stu2.setDetails('Abhi',24);
console.log(stu2.name);
console.log(stu2.rollno);
