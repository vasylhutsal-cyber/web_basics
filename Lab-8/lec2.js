console.log("\n=== ЛЕКЦІЯ 2 ===");

var foo = 1;
function bar() {
    if (!foo) {
        var foo = 10;
    }
    console.log("Завдання 1 (foo):", foo);
}
bar();

var a = 1;
function b() {
    a = 10;
    return;
    function a() {}
}
b();
console.log("Завдання 2 (оригінал a):", a);

var aFixed = 1;
function bFixed() {
    aFixed = 10;
    return;
}
bFixed();
console.log("Завдання 2 (виправлено a):", aFixed);