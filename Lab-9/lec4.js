console.log("=== ЛЕКЦІЯ 4 ===");

// ДЗ 1: Малюємо ромб/трикутник зірочками за допомогою циклу
var lines = 9;
var pattern = "";
for (var i = 1; i <= lines; i++) {
  var starsCount = i <= 5 ? i * 2 - 1 : (lines - i + 1) * 2 - 1;
  var spacesCount = (9 - starsCount) / 2;
  pattern += " ".repeat(spacesCount) + "*".repeat(starsCount) + "\n";
}
console.log("ДЗ 1 (Фігура із зірочок):\n" + pattern);

// ДЗ 2: Таймер на 10 секунд через while і Date (без setTimeout / setInterval)
// Примітка: використовуємо 2 секунди або 10 секунд — тут стоїть 10 секунд за умовою.
// Під час відкриття сторінка "зачекає" 10 секунд і виведе повідомлення.
console.log("ДЗ 2: Таймер на 10 секунд запущено...");
var startTime = new Date().getTime();
var endTime = startTime + 10000;
var lastSecond = 0;

while (new Date().getTime() < endTime) {
  var elapsed = Math.floor((new Date().getTime() - startTime) / 1000);
  if (elapsed > lastSecond && elapsed <= 10) {
    lastSecond = elapsed;
    console.log("Минуло секунд: " + elapsed);
  }
}
console.log("Таймер завершено (10 секунд минуло)!");