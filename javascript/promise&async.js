//promise
/* 1. Creating a Promise
    new Promise((resolve, reject) => { ... })
    This creates a new Promise object. A Promise represents a value that may be available now, later, or never.
    The function you pass to the Promise constructor is called the executor. It receives two functions as arguments:
    
    resolve(value): Call this when the async operation completes successfully.
    reject(reason): Call this if the operation fails.
    setTimeout(() => { ... }, 1000);
    This simulates an asynchronous operation (like fetching data from a server) by waiting 1 second before running the code inside.
    
    const success = true;
    This variable determines if the Promise should resolve or reject. Change it to false to test the rejection path.
    
    resolve("Promise resolved successfully!");
    If success is true, the Promise is fulfilled with this message.
    
    reject("Promise was rejected.");
    If success is false, the Promise is rejected with this error message.
    
    2. Consuming the Promise
    .then(result => { ... })
    This method is called when the Promise is resolved. The result parameter receives the value passed to resolve. Here, it logs the success message.
    
    .catch(error => { ... })
    This
     */



    
// const myPromise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         const success = true; // change to false to test rejection
//         if (success) {
//             resolve("Promise resolved successfully!");
//         } else {
//             reject("Promise was rejected.");
//         }
//     }, 1000);
// });

// myPromise
//     .then(result => {
//         console.log(result);
//     })
//     .catch(error => {
//         console.error(error);
//     });
    
//     const xyz=new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             const abc=true
//             if(abc){
//                 console.log("success")
//             }
//             else{
//                 console.log("error")
//             }
//         },2000)
//     })
//     xyz
//     .then(()=>{
//         console.log("hey got it")
//     })
//     .catch(()=>{
//         console.log("error")
//     })


//Async and await 
// Simulate a delayed operation using Promise
// function fetchData() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Data received!");
//         }, 2000); // 2 seconds delay
//     });
// }

// // Using async/await
// async function getData() {
//     console.log("Fetching data...");
//     const result = await fetchData(); // Waits for fetchData to resolve
//     console.log(result); // Prints "Data received!" after 2 seconds
// }

// getData();

// console.log("Start");

//   setTimeout(() => {
//   console.log("Waiting 2 seconds...");
// }, 2000);

// console.log("End");

// function waitFor2Seconds() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Ho gaya 2 second ka kaam");
//     }, 2000);
//   });
// }
// function waitforsec(){
//     return new Promise((resolve)=>{})
// }

// async function myFunction() {
//   console.log("Start");

//   const result = await waitFor2Seconds();
//   console.log(result); // prints after 2 seconds

//   console.log("End");
// }

// myFunction();


function wait(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("hello")
        },2000)
    })
}
async function myFunction(){
    console.log("start");
  const result =await wait();
console.log(result)
}


myFunction()