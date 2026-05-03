console.log("Hello World!");

let name = "Rakesh";
let welcomeMessage = `Hello ${name}`;
console.log(welcomeMessage);
let y = null;
console.log(y);

let num1 = 5;
let num2 = "5";
console.log(num1 == num2);
console.log(num1 === num2); // checks the type and not just the value
console.log(num1 !== num2);
console.log(num1 != num2);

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
let condition = age > 20 ? "Adult" : `age is less than 20: ${age}`;
console.log(condition);

// Switch
let day = 4;
let dayname;

switch (day) {
  case 1:
    dayname = "monday";
    break;
  case 2:
    dayname = "tuesday";
    break;
  case 3:
    dayname = "wednesday";
    break;
  default:
    dayname = "sunday";
}

console.log(`It is a ${dayname}`);

// for loop

for (let i = 1; i <= 25; i++) {
  console.log(i);
}

// while loop

let k = 10;

while (k <= 25) {
  k++;
  console.log(`the value of k is ${k}`);
}

do {
  k++;
  console.log(`the value of k is ${k}`);
} while (k < 51);

// Type inference
let r = "umesh";
let isBooolean = true;
let j = 101;

// type change
console.log(typeof j);
j = isBooolean;
console.log(typeof j);

// type coercion
let m = 5 + "5"; // since the later one is string, javascript infers the type as string and concatenates
console.log(m);

let w = 45;
if (typeof w === "number") {
  console.log("w is a number");
} else {
  console.log("w is not a number");
}

// var message = prompt("Type your tweet - only 150 words allowed");

var message =
  "window.alert() instructs the browser to display a dialog with an optional message, and to wait until the user dismisses the dialog. Under some conditions — for example, when the user switches tabs — the browser may not actually display a dialog, or may not wait for the user to dismiss the dialog.";
if (message !== null) {
  console.log(`the length of the message is ${message.length}`);
  var newMessage = "";
  for (var i = 0; i < message.length && i < 150; i++) {
    newMessage += message[i];
  }
  console.log(newMessage);
  // alert(newMessage)
}

var my_array = ["test", 123, "banana"];
console.log(my_array);
my_array.push("tester");
my_array.push("fancy");
console.log(my_array);
my_array.pop();
console.log(my_array);
var brother_array = new Array("rakesh", "umesh", "dinesh");
var kids_array = new Array("Arya", "Naomi", "Shiv", "Neel");
console.log("========================");
for (let kid of kids_array) {
  console.log(`${kid}`);
}
console.log("========================");
for (let i = 0; i < kids_array.length; i++) {
  console.log(kids_array[i]);
}
console.log("========================");
for (let i = kids_array.length - 1; i >= 0; i--) {
  console.log(kids_array[i]);
}

let kids_age_map = {
  Arya: 15,
  Naomi: 9,
  Shiv: 8,
  Neel: 5,
};
console.log("========================");

for (let key in kids_age_map) {
  if (kids_age_map.hasOwnProperty(key)) {
    console.log(`${key} : ${kids_age_map[key]} `);
  }
}

console.log("========================");
Object.keys(kids_age_map).forEach((key) => {
  console.log(`${key} : ${kids_age_map[key]}`);
});

console.log(`Aryas age is ${kids_age_map.Arya}`);

person_john = {
  firstname: "John",
  lastname: "Doe",
  age: 55,
  height: 6,
  email: "something@something.com",
  fullname: function name(params) {
    return this.firstname + " " + this.lastname;
  },
};

person_john.email = "john@gmail.com";
person_john.hobby = new Array("Hiking", "biking");
console.log(person_john);
delete person_john.email;
console.log(person_john);

if (person_john.hasOwnProperty("age")) {
  person_john.age++;
}
console.log(person_john);
console.log(person_john.fullname());

//annonymous function
let add = function (a, b) {
  return a + b;
};

console.log(add(5, 6));

// arrow function
const product = (a, b) => {
  a ** b;
};
console.log(product(2, 3));

// string operations
text = "Hello, world!";
arr = text.split(",");
console.log(arr.join("-"));
newText = text.replace("!", " with Rakesh!");
console.log();
console.log(text.toUpperCase());
console.log(newText.substr(18, 24));
const str = " Hello, World! World is beautiful!    ";
console.log(str.replace("beautiful", "amazing"));
console.log(str.toUpperCase());
console.log(str.trim());

function checkIfPalindrome(str) {
  let low = 0;
  let high = str.length - 1;
  while (low < high) {
    if (str[low] !== str[high]) {
      return false;
    }
    low++;
    high--;
  }

  return true;
}

console.log(checkIfPalindrome("racecar")); // Output: true
console.log(checkIfPalindrome("hello")); // Output: false
console.log(checkIfPalindrome("madam")); // Output: true
console.log(checkIfPalindrome("")); // Output: true (an empty string is considered a palindrome)
console.log(checkIfPalindrome("a")); // Output: true (a single character is considered a palindrome)

function longestStringWithoutRepeat(str) {
  let start = 0;
  let end = 0;
  let maxStart = 0;
  let maxLength = 0; //track the string...
  let set = new Set();

  while (end < str.length) {
    let c = str.charAt(end);
    if (!set.has(c)) {
      set.add(c);
      end++;
      if (maxLength < end - start) {
        maxLength = end - start;
        maxStart = start;
      }
    } else {
      set.delete(str.charAt(start));
      start++;
    }
  }

  return str.substr(maxStart, maxLength + maxStart);
}

function maxSubbarrayProduct(nums) {
  let max = nums[0];
  let currMax = nums[0];
  let start;
  let end;
  let startIndex;

  for (let i = 1; i < nums.length; i++) {
    if (currMax < 0) {
      currMax = nums[i];
      startIndex = i;
    } else {
      currMax *= nums[i];
    }

    if (max < currMax) {
      max = currMax;
      start = startIndex;
      end = i;
    }
  }
  return [start, end];
}

console.log(maxSubbarrayProduct([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

function twoSum(nums, target) {
  let map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const compliment = target - nums[i];

    if (map.has(compliment)) {
      return [map.get(compliment), i];
    }

    map.set(nums[i], i);
  }
  return [-1, -1];
}

let a = [2, 7, 11, 15, 21, 4, 9];
const target = 9;
result = twoSum(a, 9);
console.log(result);

// Error handling

user = { name: "Rakesh", role: "Admin" };

function getRole1(user) {
  if (user.role === undefined || user.name == undefined) {
    throw new Error(`user role was not provided ${user.role}`);
  } else return user.role;
}

console.log(getRole1(user));

// arrow function

const getRole = (user) => {
  return user.role;
};

// destructuring
const getFullName = ({ name, surname, age, isActive }) => {
  return name + " " + surname + " " + age + " " + isActive;
};

console.log(
  getFullName({ name: "Jack", surname: "Sparrow", age: 30, isActive: true })
);

// call by object reference (mutating the same object in memory)
const config = {
  url: "http://www.google.com",
  id: 25,
};

const extendedConfig = (config) => {
  config.port = 8070;
  return config;
};

console.log(extendedConfig(config));
console.log(config);

let s1 = "rakesh";
let s2 = s1;
s2 = "umesh";
console.log(s2, s1);

function reverseArray(arr) {
  let i = 0;
  let j = arr.length - 1;

  while (i < j) {
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;

    i++;
    j--;
  }

  return arr;
}

console.log(reverseArray([24, 7, 9, 56, 89, 34]));
