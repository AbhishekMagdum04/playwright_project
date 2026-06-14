let num = [21,22,23,24,25,26];
console.log(num);

let names = ['Abhi', 'kavi','nexus','annya','sush'];
console.log(names);

//other way of writing syntax
let cars = new Array('Maruti','ford','TaTa','mahindra');
console.log(cars);

console.log(cars[2]);


//modifying array elemnet in array
cars[3]='Honda';
console.log(cars);

//adding new element in array
names.push('Vishal');
console.log(names);

//length
console.log(names.length);


let i;
for(i in names){
    console.log(names[i]);
}

