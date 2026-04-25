const { log } = require("console");
const fs=require("fs")

/* to read a file  */
// const result=fs.readFileSync("./contact.txt","utf-8");
// console.log(result);


/* to write a file  */
// const result=fs.writeFileSync("./contact.txt","ji haa ");
// console.log(result);

/* with error reading file */
// fs.readFile("./contact.txt","utf-8",(err,result)=>{
//     if(err){
//         console.log("error in reading ile:",err);
//     }
//     else{
//         console.log("file data is :",result);
//     }
// })

/* note: file ka data delete ho ja rha hai oor oha pe 
new data aa ja rha to overcome this we will do */


/* to write file after the words */
// fs.appendFileSync("contactc.txt", "hii there\n");
// console.log("Content appended successfully!");

/* to create a folder  */
// console.log(fs.statSync("./contactc.txt"));
// fs.mkdirSync("my-docss/a",{recursive:true});

/* to delete a file  */
// fs.unlink("cntactc.txt",(err)=>{
//     if(err){
//         console.log("file not deleted:",err);

//     }
//     else{
//         console.log("file deleted succcessfully");
//     }
// })

/* blocking and non-blocking  */
// console.log("1");
// const result=fs.readFileSync("./contact.txt","utf-8");
// console.log(result);
// console.log("2");

/* non-blocking */
// console.log("1");
// const result=fs.readFile("./contact.txt","utf-8",(err, result) => {
//     console.log(result);
// });

// console.log("2");