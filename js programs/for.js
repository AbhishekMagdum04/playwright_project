let i;

for(i=1;i<8;i++){
    console.log('value of i is: '+i);
}

let colours =['red', 'green', 'blue', 'yellow'];
let x;

// for in dealis with properties of an array and not the values.
// so here x will print index property for each element.
for( x in colours){
    console.log(x);
}

// to print the actual values using for in write syntax as below .
for( x in colours){
    console.log(colours [x]);
}

 console.log('==============================================')
//for of will print the actual values not properties.
for(x of colours){
    console.log(x);

}