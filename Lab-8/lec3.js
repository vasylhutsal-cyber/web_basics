console.log("\n=== ЛЕКЦІЯ 3 ===");

var x = 5;

console.log("-x:", -x);
console.log("++x:", ++x);
console.log("--x:", --x);
console.log("!true:", !true);
console.log("~x:", ~x);
console.log("typeof x:", typeof x);

console.log("x + 3:", x + 3);
console.log("x % 2:", x % 2);
console.log("x === '5':", x === "5");
console.log("true && false:", true && false);
console.log("true || false:", true || false);

var status = (x >= 5) ? "Число >= 5" : "Число < 5";
console.log("Тернарний:", status);

var line1 = "Нехай завжди буде сонце,\n";
var line2 = "Нехай завжди буде небо,\n";
var line3 = "Нехай завжди буде мама,\n";
var line4 = "Нехай завжди буду я.";
console.log(line1.concat(line2, line3, line4));