// Завдання 1. Створення масиву
{
  let colors = ["red", "green", "blue", "yellow", "purple"];
  console.log("Завдання 1");
  console.log("Весь масив:", colors);
  console.log("Перший:", colors[0]);
  console.log("Третій:", colors[2]);
  console.log("Останній:", colors[colors.length - 1]);
  console.log("Кількість елементів:", colors.length);
}

// Завдання 2. Зміна елементів масиву
{
  let numbers = [10, 20, 30, 40, 50];
  numbers[0] = 100;
  numbers[2] = 300;
  console.log("Завдання 2");
  console.log(numbers); // [100, 20, 300, 40, 50]
}

// Завдання 3. Додавання та видалення елементів
{
  let fruits = ["Apple", "Banana", "Orange"];
  console.log("Завдання 3");

  fruits.push("Kiwi");      // в кінець
  console.log("push:", fruits);

  fruits.unshift("Mango");  // на початок
  console.log("unshift:", fruits);

  fruits.pop();             // видалити останній
  console.log("pop:", fruits);

  fruits.shift();           // видалити перший
  console.log("shift:", fruits);
}

// Завдання 4. Перебір масиву
{
  let numbers = [5, 10, 15, 20, 25];
  let sum = 0;
  console.log("Завдання 4");
  for (let num of numbers) {
    console.log(num);
    sum += num;
  }
  console.log("Сума: " + sum);
}

// Завдання 5. Створення об'єкта
{
  let student = {
    name: "Олександр",
    surname: "Шевченко",
    age: 18,
    group: "КН-21",
    isStudent: true
  };
  console.log("Завдання 5");
  console.log(student);
  console.log(student.name);
  console.log(student.surname);
  console.log(student.age);
  console.log(student.group);
  console.log(student.isStudent);
}

// Завдання 6. Робота з властивостями об'єкта
{
  let phone = {
    brand: "Apple",
    model: "iPhone 15",
    price: 30000
  };
  phone.model = "iPhone 16";
  phone.price = 35000;
  phone.color = "Black";
  phone.memory = 256;
  delete phone.price;
  console.log("Завдання 6");
  console.log(phone);
}

// Завдання 7. Масив об'єктів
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
