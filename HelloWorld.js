console.log("Hello World!");

let name = "Rakesh";
let welcomeMessage = `Hello ${name}`;
console.log(welcomeMessage);
let y = null
console.log(y)

let num1 = 5;
let num2 = '5';
console.log(num1==num2);
console.log(num1===num2); // checks the type and not just the value
console.log(num1!==num2);
console.log(num1!=num2);

let isTrue = true;
let isFalse = false;

console.log(isTrue && isFalse); //false
console.log(isTrue || isFalse); //true
console.log(!isTrue); //false

//Urinary operator
let count = 10;
count++;
console.log(count);
count--;
console.log(count);

// Ternary operator
let age = 18;
let condition = age > 20 ? 'Adult' : `age is less than 20: ${age}`;
console.log(condition)

// Switch 
let day = 4;
let dayname;

switch(day) {
    case 1: dayname = 'monday';
    break;
    case 2: dayname = 'tuesday';
    break;
    case 3: dayname = 'wednesday';
    break;
    default: dayname = 'sunday';
}

console.log(`It is a ${dayname}`);


// for loop

for(let i =1 ; i<=25; i++){
    console.log(i);
}

// while loop

let k = 10;

while(k<=25){
    k++;
    console.log(`the value of k is ${k}`)
}

do{
    k++;
    console.log(`the value of k is ${k}`)
}while(k<51)


// Type inference
let r = "umesh";
let isBooolean = true;
let j = 101;

// type change
console.log(typeof(j));
j = isBooolean;
console.log(typeof(j))

// type coercion
let m = 5 + "5"; // since the later one is string, javascript infers the type as string and concatenates
console.log(m);

let w = 45;
if(typeof(w) === 'number'){
    console.log('w is a number');
}else{
    console.log('w is not a number');
}