//! api key 1. (pick) 
// interface user{
//     id:string,
//     name:string,
//     age:number,
//     email:string,
//     password:string
// }

// type updateprops=Pick<user,'name' | 'age' | 'email'>
// //! api key 2.partial
// type updatepartial=Partial<updateprops>
// function updateuser(updated:updatepartial){
//     console.log(`name is: ${updated.name} , age is ${updated.age} and email is ${updated.email}`)

// }
// // updateuser({name:"ayushi",age:21,email:"ayushi@gmail.com"})
// updateuser({name:"ayushi"})






// ! read only

// type user= {
// //  readonly   name:string,
// //    readonly age:number
//    name:string,
//    age:number
// //    Both name and age cannot be reassigned later.
// }
// const users:Readonly<user>={
//     name:"ayushi",
//     age:21
// }

// console.log(users.name,users.age)




// ! record=>key:value

// type users=Record<string,{age:number,name:string}>
// const user:users={
//     "abc":{age:21,name:"ayushi"}  ,
//     "iuy":{age:18,name:"priyanshi"}
// }
// 




// ! map 

// const users=new Map()
// users.set("a",{b:"c",d:"e"})
// users.set("f",{p:"u",y:"t"})
// const user=users.get("a")
// console.log(user)
// users.delete("f")
// console.log("f")



// type us={
//     b:string,
//     d:string
// }
// const users=new Map<string,us>()
// users.set("a",{b:"c",d:"e"})
// users.set("f",{b:"u",d:"t"})
// const user=users.get("a")
// console.log(user)
// users.delete("f")
// console.log("f")



// ! exclude


type eventype='click' | 'scroll' | 'mousemove'
type excludetype=Exclude<eventype,'scroll'>
function handler(event:excludetype){
    console.log(`handling event : ${event}`)
}

handler('click')






