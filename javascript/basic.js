// for each in javascript
// Array.foreach(function (currentValue,index,array){
//     //your code
// })

let colors=['red','green','blue'];

// colors.forEach(function(colors){
//     console.log(colors)

// })

// by using arraw function
// colors.forEach((color,index)=>{
//     console.log(`color at ${index} ${color}`)
// })

//real life example
// let users = [
//   { name: "Abhi", age: 25 },
//   { name: "Raj", age: 30 },
//   { name: "Priya", age: 22 }
// ];
// users.forEach((users)=>{
//     console.log(users)
// })

// let students = [
//   { name: "A", age: 25 },
//   { name: "R", age: 30 },
//   { name: "P", age: 22 }
// ];

// students.forEach((students)=>{
//     console.log(users)
//     console.log(students )
    
// })

/* combinig the output */

// students.forEach((student)=>{
//     let combining={
//         student:student,
//         allUsers:users
//     }
//     console.log(combining)
// })

// students.forEach((student) => {
//   console.log(JSON.stringify(student) + " | " + JSON.stringify(users));
// });


/* Array 

let items = ["pen", "book", "notebook"];
items.push("eraser");         // ["pen", "book", "notebook", "eraser"]
items.pop();                  // ["pen", "book", "notebook"]
items.unshift("pencil");      // ["pencil", "pen", "book", "notebook"]
items.splice(1, 1);           // removes "pen"
*/
       
//Question
// let students = [
//   { name: "Abhi", marks: 85, grade: "B" },
//   { name: "Raj", marks: 95, grade: "A" },
//   { name: "Priya", marks: 70, grade: "C" }
// ];

// students.forEach((student)=>{
//     console.log(`${student.name} scored ${student.marks} and got ${student.grade}`)
// })