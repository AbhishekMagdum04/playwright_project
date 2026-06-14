//4 . Create an array of colours. Display values and properties.
let colours = ['red','yellow','pink','blue','white'];
let y;

// printing the values 
for(y of colours){
  console.log(y);
}
// printing the properties
for(y in colours){
  console.log(y);
}

console.log(colours.length);

//Add new colour in it. Display values.
colours.push('black');
console.log(colours);

// Get the length and display
 console.log(colours.length);


