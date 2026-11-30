//1.find average with pure logic.
// let numbers=[10,20,30,40,50];
// let sum=0
// let avg=0;
// for(let i=0;i<numbers.length;i++){
//     sum=sum+numbers[i];
// }
// avg=sum/numbers.length;
// console.log(avg);
//output:30

////find average with reduce
// let numbers=[10,20,30,40,50]
// let sum=numbers.reduce(function(total,num){
//     return total+num;
// },0);
// let average=sum/numbers.length;
// console.log(average)
//output:30

//_______________________________________________________________________________________________________//
//2.count positive numbers with uisng pure logic.
// let numbers=[-10,20,-5,30,0,40,-2];
// let count=0;
// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]>0){
//         count++;
//     }
// }
// console.log(count)
//output:3

//count positive numbers with reduce
// let numbers=[-10,20,-5,30,0,40,-2];
// let result=numbers.reduce(function(count,num){
//     if(num>0){
//         count++;
//     }
//     return count;
// },0);
// console.log(result)

//output:3

//__________________________________________________________________________________________________________________//
//3.find the most frequent element with pure logic
// let numbers = [1, 2, 3, 2, 4, 2, 5, 3];
// let maxCount = 0;
// let mostFrequent = 0;

// for(let i = 0; i < numbers.length; i++) {
//     let count = 0;

//     for(let j = 0; j < numbers.length; j++) {
//         if(numbers[i] === numbers[j]) {
//             count++;
//         }
//     }

//     if(count > maxCount) {
//         maxCount = count;
//         mostFrequent = numbers[i];
//     }
// }

// console.log(mostFrequent)

//output:2

//find the most frequent element with reduce.
// let numbers = [1, 2, 3, 2, 4, 2, 5, 3];
// let frequency = numbers.reduce(function(acc, num) {
//     if(acc[num]) {
//         acc[num]++;
//     } else {
//         acc[num] = 1;
//     }
//     return acc;
// }, {});

// let result = Object.keys(frequency).reduce(function(max, num) {
//     if(frequency[num] > frequency[max]) {
//         return num;
//     }
//     return max;
// });

// console.log(Number(result));

//output:2
//_________________________________________________________________________________________________________________________//

//4.count Even Numbers with pure logic
// let even=[10,15,20,25,30,35];
// let evencount=0;
// for(let i=0;i<even.length;i++){
//     if(even[i]%2==0){
//         evencount++
//     }
// }
// console.log(evencount);

//output:3

//count Even Numbers with reduce
// let even=[10,15,20,25,30,35];
// let res=even.reduce(function(count,num){
//     if(num%2==0){
//         count++;

//     }
//     return count;
// },0);
// console.log(res);

//output:3
//________________________________________________________________________________________________________________________//

//5.Count Occurrences find the frequency of each element in  an array with pure logic
// let numbers=[1,2,2,3,1,4,2,3];
// let result={};
// for(let i=0;i<numbers.length;i++){
//     let num=numbers[i];
//     if (result[num]){
//         result[num] ++;
//     }else{
//         result[num] =1;
//     }
// }
// console.log(result);

//output:{ '1': 2, '2': 3, '3': 2, '4': 1 }

//Count Occurrences find the frequency of each element in  an array with reduce
// let numbers = [1, 2, 2, 3, 1, 4, 2, 3];

// let result = numbers.reduce(function(acc, num) {

//     if(acc[num]) {
//         acc[num]++;
//     } else {
//         acc[num] = 1;
//     }

//     return acc;

// }, {});

// console.log(result);

//output:{ '1': 2, '2': 3, '3': 2, '4': 1 }

//_________________________________________________________________________________________________________________________//
//6.find the second largest element in an array with pure logic
// let numbers=[10,50,30,80,60];
// let largest=-Infinity;
// let secondlargest=-Infinity;
// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]>largest){
//         secondlargest=largest;
//         largest=numbers[i];
//     }
//     else if(numbers[i]>secondlargest && numbers[i] !== largest){
//         secondlargest=numbers[i]
//     }

// }
// console.log(secondlargest);

//output:60

//find the second largest element in an array using reduce
// let numbers = [10, 50, 30, 80, 60];

// let result = numbers.reduce(function(acc, num) {

//     if(num > acc.largest) {
//         acc.secondLargest = acc.largest;
//         acc.largest = num;
//     }
//     else if(num > acc.secondLargest && num !== acc.largest) {
//         acc.secondLargest = num;
//     }

//     return acc;

// }, {largest: -Infinity, secondLargest: -Infinity});

// console.log(result.secondLargest);

//output:60
//___________________________________________________________________________________________________________________//
//7. Sum of Object Properties: Calculate the total marks of all students with pure logic
// let students=[
//     {name:"rahul",marks:80},
//     {name:"priya",marks:90},
//     {name:"Arjun",marks:70}

// ];
// let total=0;
// for(let i=0;i<students.length;i++){
//     total=total+students[i].marks;
// }
// console.log(total)

//output:240

//Sum of Object Properties: Calculate the total marks of all students using reduce.
// let students=[
//     {name:"rahul",marks:80},
//     {name:"priya",marks:90},
//     {name:"Arjun",marks:70}

// ];
// let result=students.reduce(function(total,student){
//     return total+student.marks
// },0);
// console.log(result)

//.output:240

//___________________________________________________________________________________________________________________________________________//

//8. Calculate Total Cart Price:Find the total price of all products in a shopping cart with pure logic
// let cart = [
//     {name:"Laptop", price:50000},
//     {name:"Mouse", price:800},
//     {name:"Keyboard", price:1500}
// ];
// let total = 0;

// for(let i = 0; i < cart.length; i++) {
//     total = total + cart[i].price;
// }

// console.log(total);
//output:52300

//Calculate Total Cart Price:Find the total price of all products in a shopping cart using reduce.
// let cart = [
//     {name:"Laptop", price:50000},
//     {name:"Mouse", price:800},
//     {name:"Keyboard", price:1500}
// ];

// let result = cart.reduce(function(total, product) {
//     return total + product.price;
// }, 0);

// console.log(result);

//output:52300

//__________________________________________________________________________________________________________________________________________//

//9. Count Vowels:Count the total number of vowels present in an array of strings with pure logic.
// let words = ["javascript", "react", "python", "java"];

// let count = 0;

// for(let i = 0; i < words.length; i++) {
//     for(let j = 0; j < words[i].length; j++) {

//         if("aeiou".includes(words[i][j])) {
//             count++;
//         }

//     }
// }

// console.log(count);

//output:8

//Count Vowels:Count the total number of vowels present in an array of strings uisng reduce
let words = ["javascript", "react", "python", "java"];

let result = words.reduce(function(total, word) {

    let count = word.split("").reduce(function(acc, ch) {
        if("aeiou".includes(ch)) {
            acc++;
        }
        return acc;
    }, 0);

    return total + count;

}, 0);

console.log(result);

//output:8
















