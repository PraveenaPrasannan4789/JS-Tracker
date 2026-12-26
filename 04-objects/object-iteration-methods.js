//object iteration methods or object utilities
const employees = {
  name: "abc",
  greet() {
    return `hi ${this.name}`;
  },
};
console.log(Object.keys(employees));
console.log(Object.values(employees));

console.log(Object.entries(employees));
console.log(Object.getOwnPropertyNames(employees));

const persons = {
  name: "abc",
  age: 27,
};

console.log("keys of object", Object.keys(persons));
