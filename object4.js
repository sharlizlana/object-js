function toys( name, category, color, animal, price) {
    this.name = name;
    this.category = category;
    this.color = color;
    this.animal = animal;
    this.price = price;
    this.greet = function () {
        console.log("My name is " + this.name);
        console.log("My category is " + this.category);
        console.log("My color is " + this.color);
        console.log("I'm a " + this.animal);
        console.log("I worth " + this.price);

    }
}

let Bearies = new toys("Bearies", "Plushie", "soft pink", "bear","100 dollars");
console.log("Toys name :" + Bearies.name);
console.log("Toys category :" + Bearies.category);
console.log("Toys color :" + Bearies.color);
console.log("Toys animal :" + Bearies.animal);
console.log("Toys price :" + Bearies.price);
Bearies.greet();