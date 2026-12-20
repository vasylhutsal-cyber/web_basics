console.log("\n=== ЛЕКЦІЯ 5 ===");

// 1. Об'єкт arguments (знаходження максимуму серед довільної кількості аргументів)
function findMax() {
  var max = arguments[0];
  for (var i = 1; i < arguments.length; i++) {
    if (arguments[i] > max) {
      max = arguments[i];
    }
  }
  return max;
}
console.log("1. findMax(3, 15, 7, 42, 9):", findMax(3, 15, 7, 42, 9));

// 2. call, apply, bind
var user = { name: "Василь" };
function greet(greeting, punctuation) {
  console.log(greeting + ", " + this.name + punctuation);
}
greet.call(user, "Привіт", "!");
greet.apply(user, ["Вітаю", "."]);
var boundGreet = greet.bind(user, "Добрий день");
boundGreet("!!!");

// 3. Замикання (closure) — лічильник
function createCounter(start) {
  var count = start || 0;
  return function () {
    count++;
    return count;
  };
}
var counter = createCounter(0);
console.log("3. Closure лічильник:", counter(), counter(), counter());

// 4. Колбек (callback)
function processArray(arr, callback) {
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    result.push(callback(arr[i]));
  }
  return result;
}
console.log("4. Callback (подвоєння):", processArray([1, 2, 3, 4], function (n) { return n * 2; }));