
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