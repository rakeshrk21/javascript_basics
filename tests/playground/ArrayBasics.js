import { getRole } from "./practise.js";

const nums = [3, 4];

//inserting elements in the arrays
nums.push(5, 8, 12);
nums.unshift(22);
nums.splice(4, 0, 17, 92, 45); // inserting numbers (17, 92, 45) start at index 4 , 0 is no the delete count
nums.push(77, 61, 82);
nums.splice(7, 1, 97); // it removes/deletes the number at index 7 and replaces it with 97
console.log(nums);

//removing elements from the array
console.log(nums.pop()); // removes the last element from the array
console.log(nums.shift()); // removes the first element from the array
console.log(nums.splice(5, 1)); //removes only the element at the index 5 in the array and return the element in the array

// combining and slicing arrays
console.log(nums.concat([34, 89, 46]));
const slice = nums.slice(5);
console.log("Sliced array is: " + slice);

// combining with spread operator
first = [1, 3, 9];
second = [31, 6, 92];
const combined = [...first, "a", "b", ...second, 89, 42];
console.log(combined);
const copy = [...combined];
console.log(copy);

// joining an array
joined = nums.join(",");
console.log(joined);
message = "i am a engineer";
splitArray = message.split(" ");
console.log(splitArray);

// finding elements in primitive arrays
console.log(nums.indexOf(17));
console.log(nums.lastIndexOf(61));
console.log(nums.includes(97));

// using the find() to find element by reference
let courses = [
  { id: 1, name: "abc" },
  { id: 9, name: "xyz" },
];

const course = courses.find((course) => {
  return course.name == "xyz";
});
console.log(course);

const courseIndex = courses.findIndex((course) => {
  return course.id === 9;
});
console.log(courseIndex);

// filter positive numbers
t = [8, 9, -3, 45];
const positives = t.filter((v) => {
  return v >= 0;
});
console.log(positives);

const squares = positives.map((v) => {
  return v * v;
});
console.log(squares);

const final = squares.reduce((total, value) => {
  return (total += value);
});

console.log(final);

// Excercise

function arrayMinToMax(min, max) {
  a = [];
  for (let i = min; i <= max; i++) {
    a.push(i);
  }
  return a;
}

let arr = arrayMinToMax(-25, 25);

console.log(arr);

// function to exclude some numbers from the original array
function except(arr, nums) {
  let k = [];
  for (let num of arr) {
    if (!nums.includes(num)) {
      k.push(num);
    }
  }
  return k;
}

const exc = except(arr, [-17, 17]);
console.log("excluded: " + exc);

// move elements in array
function move(arr, index, offset) {
  for (let i = 0; i < arr.length; i++) {
    if (i === index && index + offset < arr.length) {
      temp = arr[index + offset];
      arr[index + offset] = arr[i];
      arr[i] = temp;
    }
  }
  return arr;
}

console.log(move([1, 2, 3, 4, 5], 1, 2));

//emptying array
console.log((nums.length = 0));

const users = [
  {
    id: 1,
    name: "Jack",
    isActive: true,
    age: 34,
  },
  {
    id: 2,
    name: "John",
    isActive: true,
    age: 27,
  },
  {
    id: 3,
    name: "Jill",
    isActive: false,
    age: 56,
  },
];

function getNames(array) {
  names = [];
  for (let item of array) {
    names.push(item["name"]);
  }
  return names;
}

console.log(getNames(users));

names = [];
users.forEach((user) => names.push(user.name));
console.log("names:", names);

const usernames = users.map((user) => user.name);
console.log("usernames: ", usernames);

const activeUserNames = users
  .sort((user1, user2) => (user1.age > user2.age ? -1 : 1))
  .filter((user) => user.isActive)
  .map((user) => user.name);

console.log("active users: ", activeUserNames);

const privateCounter = () => {
  let count = 0;

  return {
    increment: (val = 1) => {
      count += val;
    },
    getValue: () => {
      return count;
    },
  };
};

const closure = privateCounter();
closure.increment(5);
console.log(closure.getValue());
closure.increment(5);
console.log(closure.getValue());

// const append = (arr, el) => arr.push(el) == bad practices as you modified the contents of original array
const append = (arr, el) => [...arr, el];
let items = [4, 5, 7];
const r = append(items, 9);
console.log(r);

// callback is a function that is passed to the asyncFunc1
const asyncFun1 = (callback) => {
  setTimeout(() => {
    callback(1);
  }, 3000);
};

const asyncFun2 = (callback) => {
  setTimeout(() => {
    callback(2);
  }, 2000);
};

const asyncFun3 = (callback) => {
  setTimeout(() => {
    callback("callback for asyncFunc3");
  }, 1000);
};

asyncFun2((result) => console.log(result));

const asyncParallelFuncs = (asynFuncs, callback) => {
  const resultArr = new Array(asynFuncs.length);
  let resultCount = 0;

  asynFuncs.forEach((asyncFunc, index) => {
    asyncFunc((value) => {
      resultArr[index] = value;
      resultCount++;
      if (resultCount >= asynFuncs.length) {
        callback(resultArr);
      }
    });
  });
};

asyncParallelFuncs([asyncFun1, asyncFun2, asyncFun3], (result) =>
  console.log(result)
);

const promisifyAsyncFunction = () => {
  return new Promise((resolve) => {
    asyncFun1((data) => {
      resolve(data);
    });
  });
};

promisifyAsyncFunction().then((result) => console.log(result));

const users1 = [
  {
    id: 1,
    name: "Jack",
  },
  {
    id: 2,
    name: "John",
  },
  {
    id: 3,
    name: "Jill",
  },
];

const usersStatus = [
  {
    id: 1,
    isActive: true,
  },
  {
    id: 2,
    isActive: true,
  },
  {
    id: 3,
    isActive: false,
  },
];
