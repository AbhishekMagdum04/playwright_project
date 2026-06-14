// 1. create an array of student names.
let names = ['Abhi','kavi','sush','nexus'];
let x;


//display the names values
 for(x in names){
    console.log(names[x]);
 }

 for(x of names){
    console.log(x);
 }

 //display the names properties (index)
 for(x in names){
    console.log(x);
 }