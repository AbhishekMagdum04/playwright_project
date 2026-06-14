//the length property provides way to append a new element in array

let myarr = ['l','m','n','o','p'];
console.log(myarr);
myarr[myarr.length] = 'z';
console.log(myarr);
console.log(myarr.length);

//delete method will delete the element but index position will be as it is

delete myarr[2];
console.log(myarr);

//concat method merge two arrays and create a new 
let myclass = ['girls','boys'];
let myteam = ['tutor','manager'];
let mywholeteam = myclass.concat(myteam);
console.log(mywholeteam);

let array1 = [12,14,16];
let array2 = [13,15,17];
let newarray = array1.concat(array2);
let new1 = myclass.concat(array1);
console.log(new1);
console.log(newarray);

//array flat method reduce the dimension of array 
let A = [[1,2],['A','B','C','D'],[4,6,8]];
let B = A.flat();
console.log(B);

//splice method 
let C = ['p','q','r'];
console.log('original array is: '+C );
C.splice(2,0,'m','n');

// 1 defines position where new element should be removed and rest parameters  are actual new elements.

console.log(C);

//actually you can use splie to remove elemnets without leaving empty index .

C.splice(3,1);
console.log(C);

//splice method 
C.splice(1,1);

console.log('sliced array: '+C);
console.log(C.slice(1,2));

let result = C.slice(-4,-1);
console.log(result);


