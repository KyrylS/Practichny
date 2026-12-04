// Завдання 1. Простий лічильник (for)
console.log("Завдання 1");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Завдання 2. Зворотний відлік (while)
console.log("Завдання 2");
let n = 10;
while (n >= 1) {
  console.log(n);
  n--;
}
console.log("Старт!");

// Завдання 3. Парні числа від 2 до 20 (for)
console.log("Завдання 3");
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

// Завдання 4. Сума чисел від 1 до 10 (for)
console.log("Завдання 4");
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log("Сума: " + sum);

// Завдання 5. Таблиця множення на 5 (for)
console.log("Завдання 5");
for (let i = 1; i <= 10; i++) {
  console.log("5 × " + i + " = " + 5 * i);
}

// Завдання 6. Перебір символів рядка (for...of)
console.log("Завдання 6");
let word = "JavaScript";
for (let char of word) {
  console.log(char);
}

// Завдання 7 (додаткове). break
console.log("Завдання 7");
for (let i = 1; i <= 20; i++) {
  if (i === 6) {
    break;
  }
  console.log(i);
}
