// for (let a = 0; a < 10; a++) {
//     console.log(a);
// }



// var a=true;
// a = "hello World";
// console.log(a);
// console.log(typeof a);
// a= 5.5;
// console.log(a);
// console.log(typeof a);
// a=null;
// console.log(a);
// console.log(typeof a);
// a= undefined;
// console.log(a);
// console.log(typeof a);



// var myObj = {
//     name : "GLA",
//     location : "Mathura",
//     displayName : showName 
// };
// console.log(myObj["location"]); 
// function showName(){
//     console.log(myObj["name"]);
// }
// myObj.displayName();



// var myArr =[1, "GLA", true];
// console.log(myArr[2]);
// console.log(myArr.length);

// console.log(myArr[(myArr.length-2)]);



// const user = 'Alice';
// const items = 3;

// // Traditional concatenation
// console.log('Hello, ' + user + '. You have ' + items + ' items.');

// // Using Template Literals
// console.log(`Hello, ${user}. You have ${items} items.`); 

// Synchronous
// function doSomething(callback) {
//   callback();
// // }
// let value = "Hello World";

// doSomething(() => {
//   value = "Hello Everyone";
// });

// console.log(value);

// // Synchronous
// function doSomething(callback) {
//   callback();
// }

// // Asynchronous
// function doSomething(callback) {
//   setTimeout(callback, 0);
// }

console.log("Closures - Monetization");
function add (fn){
    let obj = {};
    return function(x, y){
      let key = `x+y`;
      if(obj.hasOwnProperty(key)){
        console.log("from cache");
        return obj[key];
      } 
      let res = fn(x, y);
      obj[key] = res;
      return obj[key];

  }
}
const myAdd = add((a,b) =>{
  return a+b;
})
console.log(myAdd(2,3));
console.log(myAdd(2,3));






let a = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Success");
  }, 1000);
});
a.then((res) => {
  console.log(res);
}).catch((rej) => {
  console.log(rej);
}).finally(() => {
  console.log("Code Compiled");
});


async function getUserID() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(1);
    }, 1000);
  });
}

async function getUserdetails(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Rishabh Barnwal", courser: "B.Tech" });
    }, 1000);
  });
}

 async function test() {
  console.log("Test Started");
  let id = await getUserID();
  let details = await getUserdetails(id);
  console.log(details);
}

test();


const promise1 = Promise.resolve(3);
const promise2 = Promise.resolve(42);
const promise3 = new Promise((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

Promise.race([promise1, promise2, promise3]).then((value) => {
  console.log(value);
}).catch((error) => {
  console.error(error);
});