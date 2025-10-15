console.log("Explore API")

const person ={
    name:"selim",
    fruit:"dalim",
    dish:"halim",
    frinends:["alim","kolim","lamim"],
    isRich:false,
    money:34000,
};
console.log(person)
//json -> js object with notation
//json.stringify

const personJson= JSON.stringify(person);
console.log(personJson)