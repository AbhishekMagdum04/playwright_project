class emp{
    empdetails(name,contact,email){
        this.name =name;
        this.contact =contact;
        this.email = email;
    }
 
    getempname(){
        return this.name;
        
    }
 
    getempcontact(){
        return this.contact;
    }
 
    getempemail(){
        return this.email;
    }
}
 
let emp1 = new emp();
 
emp1.empdetails('Abhi',9579901937,'Abhishek@hcl.com');
console.log(emp1.getempname());
console.log(emp1.getempcontact());
console.log(emp1.getempemail());

