// forEach (Array)
//  Functions and Scope
//  • Function declaration
//  • Function Expression
//  • Arrow Function
//  • Callback function
//  • Scope
//  • Hoisting

// const array = [22,3,4,4,5,65,65,5,4,43,3]

// console.log(array)
// console.log(array[1])

// array.forEach((loop)=>{
//     console.log(loop)
// })

// function declaration

// function seyHello(){
//     console.log("this is declaration function")
// }

// seyHello();

// function Expression 

// const seyHello = function (){
//     console.log("this is expression function.")
// }

// seyHello();

// function Array

// const seyHello = ()=> console.log("this is function array")

// seyHello();

// call back function 

// function seyHello(){
//     console.log("this is callback function.")
// }

// function hello(){
//     seyHello();
// }

// function world(){
//     hello();
// }

// world();


// expression callback function

// const seyHello = function(){
//     console.log("this is expression function and use callback function.")
// }

// const hello = function(){
//     seyHello();
// }

// hello();

// array callback function

// const seyHello = ()=>{
//     console.log("this is array function use the callBack function.")
// }

// const hello = ()=>{
//     seyHello()
// }

// const world = ()=>{
//     hello();
// }

// // hello();
// world();

// scope 

// let i = 10
// console.log(i)

// const scope = ()=>{
//     let i = 20;
//     console.log(i)
// }

// scope();

// Hoisting 

// hoist()

//  function hoist (){
//     console.log("this is hoisting.")
//  }

// hoist()

// const hoist = function (){
//     console.log("this is hoisting")
// }

// DOM => Document Object or Modules

// console.log(document)

// const use = ()=>{
//     const h1 = document.querySelector("h1")
// h1.innerHTML = "welcome to the dom => Document Object Modules"
// h1.style.backgroundColor = "red"
// h1.style.margin = "40px"
// h1.style.borderRadius = "30px"
// h1.style.padding = "40px"
// h1.style.width = "400px"
// h1.style.height = "none"
// h1.style.boxShadow = "30px 20px 30px"
// }

// const h1 = document.createElement("h1")
// const div = document.createElement("div")

// h1.textContent = "this is advance dom"

// div.appendChild(h1)
// document.body.appendChild(div)


// promises async/await


// const promise = async ()=>{
//     const data = await fetch("https://www.themeala")
//     const responseData = new Promise((resolve, reject) => {
//          if(data) resolve(data)

//             if(!data) reject(error)
//     })
// console.log(responseData)
// }

// promise();


// const promise = async ()=>{
//     try {
        
//     const data = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata")
//      console.log(data)
//     } catch (error) {
//         console.log(error )
        
//     }finally{
//         console.log("error case and success case")

//     }
// }

// promise();