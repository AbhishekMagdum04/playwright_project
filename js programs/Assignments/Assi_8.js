// 8. Using splice method add 2 elements and remove 3 elements from the array of 8 elements.

let A = ['1','2','3','4','5','6','7','8'];
console.log('original array is: '+A);

A.splice(2,0,'m','n');
console.log(A);

A.splice(1,1);
console.log(A);

A.pop();
console.log(A);

A.shift();
console.log(A);
