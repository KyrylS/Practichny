//Завдання 1
{
  let colors = ["Red", "Blue", "Green", "Yellow", "Purple"];

  console.log("Завдання 1");
  console.log("Весь масив:", colors);
  console.log("Перший елемент:", colors[0]);
  console.log("Третій елемент:", colors[2]);
  console.log("Останній елемент:", colors[colors.length - 1]);
  console.log("Кількість елементів:", colors.length);
}

// Завдання 2
{
  let numbers = [10, 20, 30, 40, 50];

  numbers[0] = 100;
  numbers[2] = 300;

  console.log("Завдання 2");
  console.log(numbers); // [100, 20, 300, 40, 50]
}

// Завдання 3
{
  let fruits = ["Apple", "Banana", "Orange"];
  console.log("Завдання 3");

  fruits.push("Kiwi");      // 1. в кінець
  console.log("Після push:", fruits);

  fruits.unshift("Mango");  // 2. на початок
  console.log("Після unshift:", fruits);

  fruits.pop();             // 3. видалити останній
  console.log("Після pop:", fruits);

  fruits.shift();           // 4. видалити перший
  console.log("Після shift:", fruits);
}

// Завдання 4
{
  let numbers = [5, 10, 15, 20, 25];
  let sum = 0;

  console.log("Завдання 4");
  for (let num of numbers) {
    console.log(num);
    sum += num;
  }
  console.log("Сума: " + sum); // 75
}

// Завдання 5
{
  // Замініть дані на свої
  let student = {
    name: "Кирил",
    surname: "Семенюк",
    age: 18,
    group: "І21",
    isStudent: true
  };

  console.log("Завдання 5");
  console.log("Весь об'єкт:", student);
  console.log("Ім'я:", student.name);
  console.log("Прізвище:", student.surname);
  console.log("Вік:", student.age);
  console.log("Група:", student.group);
  console.log("Студент:", student.isStudent);
}

// Завдання 6
{
  let phone = {
    brand: "Apple",
    model: "iPhone 15",
    price: 30000
  };

  phone.model = "iPhone 16";   // 1. змінити модель
  phone.price = 35000;         // 2. змінити ціну
  phone.color = "Black";       // 3. додати color
  phone.memory = 256;          // 4. додати memory
  delete phone.price;          // 5. видалити price

  console.log("Завдання 6");
  console.log(phone);          // 6. вивести результат
}

// Завдання 7
{
  let products = [
    { name: "Laptop", price: 25000 },
    { name: "Phone", price: 15000 },
    { name: "Monitor", price: 8000 }
  ];

  console.log("Завдання 7");
  for (let product of products) {
    console.log(product.name + " — " + product.price + " грн");
  }
}
