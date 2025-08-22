// cara membuat object dengan constructor function

function person(name, age, address) {
    this.name = name;
    this.age = age;
    this.address = address;
    this.greet = function () {
        console.log("Hello " + this.name);
        console.log("I'm " + this.age);
        console.log("I live in " + this.address);
    }
}
let jake = new person("Jake", 22, "Aussie");
console.log("person name :" + jake.name);
console.log("person age :" + jake.age);
console.log("person address :" + jake.address);
jake.greet();