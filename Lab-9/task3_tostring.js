console.log("\n=== ЗАВДАННЯ 3 (toString на 10 балів) ===");

// 1. Стандартний виклик toString на об'єкті та масиві
console.log("({}).toString():", ({}).toString()); // "[object Object]"
console.log("[1, 2, 3].toString():", [1, 2, 3].toString()); // "1,2,3"

// 2. Реалізація виводу "[object Array]" для масиву через Object.prototype.toString.call()
var arr = [1, 2, 3];
var arrTag = Object.prototype.toString.call(arr);
console.log("Object.prototype.toString.call([1, 2, 3]):", arrTag); // "[object Array]"