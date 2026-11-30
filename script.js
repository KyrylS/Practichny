"use strict";

// ============================================
// Завдання 1. Підключення JavaScript
// ============================================
console.log("JavaScript успішно підключено!");


// ============================================
// Завдання 2. Створення змінних різних типів
// ============================================

// 4. Основні змінні
const name = "Олександр";          // string — ім'я (не змінюється)
let age = 20;                      // number — вік (може змінюватися)
let averageGrade = 4.7;            // number з дробовою частиною
let isStudent = true;              // boolean — статус студента

// 5. Спеціальні типи
let emptyVar;                      // undefined (змінна без значення)
const nullValue = null;            // null
const bigNumber = 9007199254740993n; // bigint
const uniqueId = Symbol("id");     // symbol

// 7. Вивід значень і typeof
console.log("--- Завдання 2: Змінні ---");
console.log("name:", name, "| typeof:", typeof name);
console.log("age:", age, "| typeof:", typeof age);
console.log("averageGrade:", averageGrade, "| typeof:", typeof averageGrade);
console.log("isStudent:", isStudent, "| typeof:", typeof isStudent);
console.log("emptyVar:", emptyVar, "| typeof:", typeof emptyVar);
console.log("nullValue:", nullValue, "| typeof:", typeof nullValue);
console.log("bigNumber:", bigNumber, "| typeof:", typeof bigNumber);
console.log("uniqueId:", uniqueId, "| typeof:", typeof uniqueId);


// ============================================
// Завдання 3. Перетворення типів даних
// ============================================
console.log("--- Завдання 3: Перетворення типів ---");

// "125" → number
let val1 = "125";
let res1 = Number(val1);
console.log("Початкове:", val1, typeof val1, "→ Результат:", res1, typeof res1);

// "15.75" → number
let val2 = "15.75";
let res2 = Number(val2);
console.log("Початкове:", val2, typeof val2, "→ Результат:", res2, typeof res2);

// 250 → string
let val3 = 250;
let res3 = String(val3);
console.log("Початкове:", val3, typeof val3, "→ Результат:", res3, typeof res3);

// true → string
let val4 = true;
let res4 = String(val4);
console.log("Початкове:", val4, typeof val4, "→ Результат:", res4, typeof res4);

// "false" → boolean
let val5 = "false";
let res5 = Boolean(val5);          // будь-який непустий рядок → true
console.log("Початкове:", val5, typeof val5, "→ Результат:", res5, typeof res5);

// 0 → boolean
let val6 = 0;
let res6 = Boolean(val6);          // 0 → false
console.log("Початкове:", val6, typeof val6, "→ Результат:", res6, typeof res6);

// 1 → boolean
let val7 = 1;
let res7 = Boolean(val7);          // 1 → true
console.log("Початкове:", val7, typeof val7, "→ Результат:", res7, typeof res7);

// null → number
let val8 = null;
let res8 = Number(val8);           // null → 0
console.log("Початкове:", val8, typeof val8, "→ Результат:", res8, typeof res8);

// "45px" → number
let val9 = "45px";
let res9 = Number(val9);           // нечисловий рядок → NaN
console.log("Початкове:", val9, typeof val9, "→ Результат:", res9, typeof res9);

// "12.5kg" → number
let val10 = "12.5kg";
let res10 = Number(val10);         // нечисловий рядок → NaN
console.log("Початкове:", val10, typeof val10, "→ Результат:", res10, typeof res10);


// ============================================
// Завдання 4. Арифметичні операції
// ============================================
console.log("--- Завдання 4: Арифметичні операції ---");

// 8. Дві змінні типу string
const strA = "25";
const strB = "5";

// 9. Перетворюємо в числа та обчислюємо
const numA = Number(strA);
const numB = Number(strB);

const sum = numA + numB;           // 30
const difference = numA - numB;    // 20
const product = numA * numB;       // 125

// 10. Вивід результатів
console.log("Сума:", sum);
console.log("Різниця:", difference);
console.log("Добуток:", product);

// 11. Конкатенація без перетворення
const concatResult = "25" + "5";   // "255" (рядки склеюються)
console.log('"25" + "5" без перетворення:', concatResult);
console.log("Пояснення: оператор + з рядками виконує конкатенацію (склеювання), а не додавання.");


// ============================================
// Завдання 5. Дослідження перетворення типів
// ============================================
console.log("--- Завдання 5: Дослідження перетворення типів ---");

/*
Очікувані результати (перед запуском):

Number("hello")  → NaN          (рядок не є числом)
Number("")       → 0            (пустий рядок перетворюється в 0)
Boolean("0")     → true         (непустий рядок → true, навіть "0")
Boolean("")      → false        (пустий рядок → false)
String(null)     → "null"       (null перетворюється у рядок "null")
"10" + 5         → "105"        (конкатенація: число 5 стає рядком)
"10" - 5         → 5            (мінус змушує перетворення в числа)
typeof null      → "object"     (історична особливість JavaScript)
*/

console.log('Number("hello"):', Number("hello"));   // NaN
console.log('Number(""):', Number(""));             // 0
console.log('Boolean("0"):', Boolean("0"));         // true
console.log('Boolean(""):', Boolean(""));           // false
console.log('String(null):', String(null));         // "null"
console.log('"10" + 5:', "10" + 5);                 // "105"
console.log('"10" - 5:', "10" - 5);                 // 5
console.log("typeof null:", typeof null);           // "object"

console.log(`
Пояснення відмінностей:
1. Number("hello") → NaN, бо рядок не можна перетворити в число.
2. Number("") → 0 — пустий рядок вважається нулем.
3. Boolean("0") → true — будь-який непустий рядок є truthy.
4. Boolean("") → false — пустий рядок є falsy.
5. String(null) → "null" — null перетворюється в рядок з текстом "null".
6. "10" + 5 → "105" — оператор + з рядком робить конкатенацію.
7. "10" - 5 → 5 — оператор - завжди перетворює операнди в числа.
8. typeof null → "object" — відома особливість мови (bug з перших версій JS).
`);
