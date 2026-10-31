const marvel=["thor","ironman","spiderman"]
const dc=["superman","flash","batman"]

//marvel.push(dc)
//console.log(marvel)
//console.log(marvel[3][1])

//const allHeros=marvel.concat(dc)
//console.log(allHeros)

const all_new_heros=[...marvel,...dc]
//console.log(all_new_heros)

const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const new_another_array=another_array.flat(Infinity)
//console.log(new_another_array)


console.log(Array.isArray("Vaishnavi"))
console.log(Array.from("Vaishnavi"))
console.log(Array.from({name:"Vaishnavi)"})) //interesting

let score1=100
let score2=200
let score3=300

console.log(Array.of(score1,score2,score3))