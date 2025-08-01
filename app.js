let arr = ["Salom", "hello", "welCome"];
let result = [];

arr.forEach((e) => {
  if (e == e.toLowerCase()) {
    result.push(e);
  }
});

console.log(result);

// masala-2
let sum = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let length = Math.floor(sum.length / 2);
let a = sum.slice(length - 1, length + 2);
console.log(a);

const user = {
  name: "Laylo",
  age: 20,
  isMarried: false,
  height: 1.59,
  weight: 40,
  hoobbies: ["reading", "writing", "swimming"],
  address: {
    city: "Tashkent",
    street: "Chilonzor",
    houseNumber: 10,
  },
};

const newUser = user
newUser.name="Madina"
console.log(user);
