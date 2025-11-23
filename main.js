//Varialbe & Data

var var1 = "123";
console.log(typeof(var1)); //var is global scope

let var2 = 123;
console.log(typeof(var2));  //let is function scope

const var3 = true;
console.log(typeof(var3)); //const is function scope
 

let var4 ;
console.log(typeof(var4));

let var5 = null;
console.log(typeof(var5));

let var6 =[1,2];
console.log(typeof(var6));

let var7 = {s:1}
console.log(typeof(var7));

//Operators

//Arithmetic operator

a =10;

b =3;

console.log(a+b);

//Compare Opreator

console.log(5=="5");  //only check the value  output "true"

console.log(5==="5");  //check the value and check the type output "false"

console.log(5!="5");  //check value and output is opposite side

console.log(5!==5);  // check the value and check the data type are not same 


//Logic Operator

console.log((true && false) || (!false)); // first condition is false
                                          // second condition is true
                                          //final Condition
//(&&) AND both value true means return true 
//(!) NOT  means Opposite boolean type
//(||) OR at least one value true means true                                       



  //Conditions

  let age = 18;

 if (age>=18) {  //first check the condition true means print the if condition
    console.log("you are eligible");
    
    } else {       // false means print the else condition
   console.log("you are not eligible");
    
  }

// console.clear();

//Switch Case...

  let light = "Green"

  switch(light){
    case "red":
      console.log("Stop");
    break
    case "yello":
      console.log("Ready");
    break
    case "Green" :
      console.log("Goo");
    break    
        
      
  }



// Loops Statement

for (let i=1; i<=10; i++){ // i know the number of iteration
 console.log(i);
 
}

let j =1;

while (j<=10) {  // i dont know number of iteration. first check the condition true means print the output
  console.log(j); 
  j++
}

// console.clear();

let j1 =1;
do {           // i dont know number of iteration. first check the condition false means return the output at least one time 
  console.log(j1);
    j1++
} while (j1<=10){
 
}

// for of

let string = "Javascript";
for(let ak of string){
  console.log(ak);
  
}

// For in 

let object = {
  name:"Arikumar",
  age:22
}

for(let ak1 in object){
  console.log(object[ak1]);
  
}

//Function

//Name function 
function fun1() {
  console.log("This name function");
}
fun1();

// Annoymous Function
let fun2 =function (){
   console.log("This annoymous function");
   
}
fun2();


//arrow function

let fun3 = ()=>{
  console.log("this Arrow function");
  
}
fun3();


function fun4 (a1,b1){
  console.log(fun4);
  
}
fun4("HIi","Welcome");

//Higher Order Fuction

function high (){
  console.log("Web Devlopment");
  
}
function call (){
  console.log("Full stack devlopment");
  
}
high(call());

//Generator function

function* fun5(){
  yield "Arikumar"
  yield "Salem"
}

console.log(fun5);



//Arrays

let fruits = ["Appel", "Banana", "Orange"]

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits);


//Objects

let fruit = {
    redFruits : "Apple",
    greenFruits: "Watermelon",
}

console.log(fruit.redFruits);
console.log(fruit.greenFruits);

//Spread Operator 

let arr1 = [1,2,3];
let arr2 = [4,5,6];

let arr3 = [...arr1,...arr2];

console.log(arr3);


//Rest Operator

let rest = (a, b, c,...d)=>{ //parameters a,b,c assign the first three argument. d is a remaining argument
  console.log(a+b+c); 

  console.log(d);
  
}

rest(1,2,3,4,5,6,7);

//Destructure

let des = [95,85,75,65,55];

let [f1,s1,t1] =des;

console.log(`${"Firstmark" +f1}`); //first variable "f1" assign the first element 
console.log("Second mark" + t1); //Second variable "s1"  assign the second element 
console.log("Third mark" + s1); // third variable "t1" assign the third element  








