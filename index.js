// console.log(9);

// //let
// let name = "Alpesh";
// console.log(name);

// //const
// const am = "Alpesh";
// console.log(am);

// var sachin = "vadodara";
// console.log(sachin)



// bool = true;
// console.log(typeof(bool));

// let big= 42000003885869900294859400493889029839850433;
// console.log(typeof(big));


// let person = {firstName:"John", lastName:"Doe"};
// console.log(typeof(person));

// let x = null;
// console.log(typeof(x));


// let y;
// console.log(typeof(y));





// creating a object 
// let Myself={
//     Name:"Sachin",
//     Age:"100",
//     State:"Guj",
//     Education:"PU",
// }
// console.log(Myself);
// console.log(typeof(Myself));
// console.log(Myself.Age);
// console.log(Myself.State);
// console.log(Myself.Name);


// const nums = [4,5,8,9,1,2];
// console.log(nums);
// console.log(typeof(nums));
// console.log(nums[2]);

// function sum(a, b) {
//     return a + b;
// }
// console.log(sum(5, 6));


// var age = 20;
// if(age>=18){
//     console.log("Adult");
// }
// else{
//     console.log("Ravikant");
// }

// var num = 3;
// if(num%2==0){
//     console.log("Even Number");
// }
// else{
//     console.log("Odd Number");
// }

// for loops
// for(let i=0;i<11;i++){
//     console.log(i);
// }

// function sum(a){
//     let s = 0;
//     for(let b=1;b<=a;b++) s = s+b;
//     console.log(s);
// }
// sum(9);

const users = [{
		name: "Sachin",
		age: 21
	}, {
		name: "Om",
		age: 22
	}
]

// const user1 = users[1] 
// const user1Age = users[1].age
// console.log(user1Age)
// console.log(user1)


// const intro =  {
//     name:"sachin",
//     age:21,
//     subject:{
//         subject1:"Maths",
//         subject2:"Science",
//         subject3:"English"
//     }
// }
// const s1 = intro.subject.subject3
// console.log(s1)


// type conversion
//string to number
// let str =  "12343";
// console.log(typeof(str));
// let num = Number(str);
// console.log(typeof(num));

// //number to string
// let val = 90;
// console.log(typeof(val));

// console.log("5"==5)
// console.log("5"=== 5)
// console.log(false==0)
// let score = 50;
// if(score >= 90){
//     console.log("Excellent");
// }
// else if(score >= 80){
//     console.log("Good");
// }
// else if (score >= 70){
//     console.log("Average");
// }
// else if (score >= 60){
//     console.log("Below Average");
// }
// else{
//     console.log("Fail");
// }




// function Day(num){
//     switch(num){
//         case 1:
//             console.log("Monday");
//             break;
//         case 2:
//             console.log("Tueday");
//             break;
//         case 3:
//             console.log("Wednesday");
//             break;
//         case 4:
//             console.log("Thursday");
//             break;
//         case 5:
//             console.log("Friday");
//             break;
//         case 6:
//             console.log("Saturday");
//             break;
//         case 7:
//             console.log("Sunday");
//             break;
//         default:
//             console.log("Please enter valid number")
//     }
// }
// console.log(Day(8));

// function position(direction){
//     switch(direction){
//         case "UP":
//             console.log("Player Moved up");
//             break;
//         case "DOWN":
//             console.log("Player Moved Down");
//             break;
//         case "LEFT":
//             console.log("Player Moved Left");
//             break;
//         case "RIGHT":
//             console.log("Player Moved Right");
//             break;
//         default:
//             console.log("Invalid Direction");
//     }
// }
// position("UP")


// const fruit = "apple";
//  switch(fruit){
//     case "apple":
//     case "pear":
//         console.log("Common fruit");
//         break;

//     case "dragonfruit":
//         console.log("Exotic fruit");
//         break;
//     default:
//         console.log("Citrus fruit");
//  }


// function cal(a,b,exp){
//     switch(exp){
//         case "+":
//             console.log("Addition of a and b is",a+b);
//             break;
//         case "-":
//             console.log("Subtration of a and b is",a-b);
//             break;
//         case "*":
//             console.log("Multiplication of a and b is",a*b);
//             break;
//         case "/":
//             console.log("Division of a and b is",a/b);
//             break;
//         default:
//             console.log("Please enter valid operator");
//     }
// }
// cal(5,2,"+")
// cal(5,2,"-")
// cal(5,2,"*")
// cal(5,2,"/")



//function grading(grades){
//     switch(grades){
//         case "A":
//             console.log("Excellent");
//             break;
//         case "B":
//             console.log("Good");
//             break;
//         case "C":
//             console.log("Average");
//             break;
//         case "D":
//             console.log("Below Average");
//             break;
//         case "F":
//             console.log("Fail");
//             break;
//         default:
//             console.log("Please enter valid grades");
//     }
// }
// grading("A");


// for(let i=2;i<=30;i++){
//     if(i==13){
//         continue;
//     }
//     else if(i==25){
//         break;
//     }
//     else if(i%3==0 && i%5==0){
//         console.log("FizzBuzz");
//     }
//     else if (i%3==0){
//         console.log("Fizz");
//     }
//     else if(i%5==0){
//         console.log("Buzz");
//     }
// }
// for (let i = 1; i <= 30; i++) {
//     if (i == 13) {
//         continue;
//     }

//     if (i == 25) {
//         break;
//     }

//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("Fizz Buzz");
        
//     } else if (i % 3 == 0) {
//         console.log("Fizz");
//     } else if (i % 5 == 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }

// for(let i=1;i<=30;i++){
//     if(i%7==0) break;
//     else console.log(i);
// }

// const nums = [5,4,3,2,1,-5,0,-3,2,0,3,2,1,-5,0,-3,2,0]
// for(let i=0;i<nums.length;i++){
//     if(nums[i]<0) continue;
//     else console.log(nums[i]);
// }

//do-whileLoop
// let n = 3;
// do{
// 	console.log(n);
// 	n = n*2;
// }while(n  <= 256);


// let name = "Ambrish";
// for(s of name){
//     console.log(s);
// }
// const arr = [1,2,3,4,5,6];
// for(let i in arr) console.log(i*i);

// const car = {
// 	name:"Audi",
// 	price:100000,
// 	color:"white",
// 	location:"Ahmedabad",
// 	year:2030
// };
// for(const key in car){
// 	console.log(key,car[key]);
// }

// const fruits = ["Apple","Mango","Orange","Grapes"];
// fruits.forEach(function(fruit,index)
// {
//     console.log(`fruit ${index} : ${fruit}`);
// });


// const nums = [2,4,6,7,8,9];
// const squares = [];
// nums.forEach(function(num){
//     squares.push(num*num);
// })
// console.log(squares);

// const arr = [{
// 	name:"Sachin",
// 	name:"Om"
// }]


// let colors = ["blue", "black", "Green", "Violet"]; 
// colors[1] = "Orange"; 
// colors.push("red"); 
// console.log(colors);
// for (let i = 0; i < colors.length; i++) {
//     console.log(arr[i]);
// }

let arr = [];
arr.push("eat");
arr.push("code");
arr.push("sleep");

