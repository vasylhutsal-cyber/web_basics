console.log("=== ЛЕКЦІЯ 1 ===");

var varObject = { name: "Василь", course: 1 };
var varArray = [1, 2, 3];
var varString = "123";
var varNumber = 456;
var varFunction = function () { return "Hello"; };
var varBoolean = true;
var varUndefined = undefined;
var varNull = null;

console.log("varObject:", typeof varObject);
console.log("varArray:", typeof varArray, "| Array.isArray:", Array.isArray(varArray));
console.log("varString:", typeof varString);
console.log("varNumber:", typeof varNumber);
console.log("varFunction:", typeof varFunction);
console.log("varBoolean:", typeof varBoolean);
console.log("varUndefined:", typeof varUndefined);
console.log("varNull:", typeof varNull);

var strVal = "100";
var numVal = 200;
console.log("До обміну:", strVal, typeof strVal, "|", numVal, typeof numVal);

var temp = Number(strVal);
strVal = String(numVal);
numVal = temp;
console.log("Після обміну:", strVal, typeof strVal, "|", numVal, typeof numVal);

var s = "50";
var n = 50;
console.log("'50' == 50:", s == n);
console.log("'50' === 50:", s === n);

var secretNumber = 2026;
var key = 777;
var encrypted = secretNumber ^ key;
var decrypted = encrypted ^ key;
console.log("Оригінал:", secretNumber, "| Зашифровано:", encrypted, "| Розшифровано:", decrypted);