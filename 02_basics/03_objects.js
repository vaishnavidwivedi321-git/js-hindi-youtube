// singleton

//object literals

const mySym=Symbol("key1")

const JsUser={
    name: "Vaishnavi",
    "full name": "Vaishnavi Dwivedi",
    [mySym]: "mykey1",
    age: 18,
    location: "jaipur",
    isLoggedIn: false,
    lastLoginDays: ["Monday","Saturday"]
}

//console.log(JsUser.name)
//console.log(JsUser["full name"])
//console.log(JsUser[mySym])

JsUser.location="punjab"
//console.log(JsUser.location)
//Object.freeze(JsUser)
JsUser.location="lucknow"
//console.log(JsUser.location)

//console.log(JsUser)

JsUser.greeting=function(){
    console.log("Hello JS user")
}

JsUser.greeting2=function(){
    console.log(`Hello JS user,${this.name}`)
}

console.log(JsUser.greeting())
console.log(JsUser.greeting2())