// alert('Alert'); // undefined
// confirm('Yes/No'); // boolean
// prompt('Input'); // string

//Завдання 1:
// Запропонуйте користувачу ввести число за допомогою prompt().
// Збережіть введене значення у змінну number.
// Перевірте, чи дорівнює змінна number числу 10:
//    Якщо так – виведіть повідомлення 'Вірно' у alert().
//    Якщо ні – виведіть 'Невірно'.

// Підказка: prompt завжди повертає рядок (String), тому перед перевіркою
// перетворіть значення на число за допомогою Number().

// Код
// const number = Number(prompt("Введіть число:"));

// if (number !== null || number !== '') {
//   console.log('Введи число:');
// }

// if (number === 10) {
//   alert("Вірно!");
// } else {
//   alert("Не вірно!");
// }
// console.log(typeof number, number);

//Завдання 2:
// У змінній min лежить випадкове число від 0 до 59.
// Визначте, в яку чверть години потрапляє
// це число (у першу, другу, третю чи четверту).
// Виведіть в alert відповідне повідомлення, наприклад:
// "10 входить в першу чверть"

// const min = Math.floor(Math.random() * 59);

// Код
// const min = Math.floor(Math.random() * 59);
// console.log(min);
// let message = "";

// if (min < 15) {
//   message = `${min} входить в першу чверть`;
// } else if (min < 30) {
//   message = `${min} входить в другу чверть`;
// } else if (min < 45) {
//   message = `${min} входить в третю чверть`;
// } else {
//   message = `${min} входить в четверту чверть`;
// }
// alert(message);

//Завдання 3:

// Змінна num може набувати 4 значення: '1', '2', '3' або '4'
// (запитуй це значення у користувача через prompt).
// Якщо вона має значення '1', то у змінну result запишіть 'зима',
// якщо має значення '2' - 'весна' і так далі.
// Розв'яжіть завдання через switch-case.
// Не забудьте про дефолтне значення, на випадок, якщо користувач
// введе в prompt щось інше. В такому випадку result має набувати значення:
// "Вибачте, але ви маєте ввести значення від 1 до 4 включно".
// Значення змінної result виведіть в консоль.

// Код
// const number = Number(prompt("Введіть число від 1 до 4:"));
// let message = "";
// switch (number) {
//   case 1:
//     message = "зима";
//     break;
//   case 2:
//     message = "весна";
//     break;
//   case 3:
//     message = "літо";
//     break;
//   case 4:
//     message = "осінь";
//     break;
//   default:
//     message = "Вибачте, але ви маєте ввести значення від 1 до 4 включно";
// }
// alert(message);

//Завдання 4:

// Отримуйте від користувача число (кількість хвилин) через prompt
// і виводьте у консоль рядок у форматі годин та хвилин.
// Приклад: користувач вводить в prompt '70' -> в консолі відобразиться '01:10'.
// Корисне посилання для відображення годин та хвилин у потрібному форматі ('01' замість '1'):
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart#examples

// Код

// const number = Number(prompt("Введіть число:"));
// const hours = Math.floor(number / 60);
// const minutes = number % 60;
// console.log("hours", hours);
// console.log("minutes", minutes);

// const normalizeHours = String(hours).padStart(2, "0");
// const normalizeMinutes = String(minutes).padStart(2, "0");

// console.log(`${normalizeHours}:${normalizeMinutes}`);

//Завдання 5:

// Напишіть код, який запитуватиме у користувача
// логін за допомогою prompt і виводить результат в консоль браузера

// Після цього додайте перевірку введеного користувачем значення:
// Якщо відвідувач вводить "Адмін",
// то prompt запитує пароль (не забудьте зберігти його у змінну для подальшої перевірки).
// Якщо нічого не ввели або натиснули Cancel,
// Вивести в alert строку "Скасовано"
// В іншому випадку вивести в alert рядок "Я вас не знаю"

// Пароль перевіряти так:
// Якщо введено пароль "Я головний",
// то вивести в alert рядок "Добрий день!",
// в іншому випадку вивести в alert рядок "Невірний пароль!"

// Код
// const login = prompt("Login:");
// console.log(login);

// if (login === "Адмін") {
//   console.log("Ok");
//   const password = prompt("Password:");
//   if (password === "Я головний") {
//     alert("Добрий день!");
//   } else {
//     alert("Невірний пароль!");
//   }
// } else if (login === null || login === "") {
//   alert("Cancel");
// } else {
//   alert("Я вас не знаю");
// }

//Завдання 6:

// Використайте цикл while, щоб вивести в console всі числа від 0 до 20 включно.

// Код

// let count = 0;
// while (count <= 20) {
//   console.log(count);
//   count += 1;
// }

//Завдання 7:

// Напишіть функцію getNumbers(min, max), що приймає 2 параметри -
// мінімальне і максимальне число відповідно.
// Напишіть цикл всередині функції, який виводить у консоль
// всі числа від max до min за спаданням.
// Окрім цього, підрахуйте суму всіх парних чисел в цьому циклі
// і поверніть її з функції.

// Код
// function getNumbers(min, max) {
//   let sum = 0;
//   for (let i = max; i >= min; i--) {
//     console.log("number", i);
//     if (i % 2 === 0) {
//       sum += i;
//     }
//   }
//   return sum;
// }
// const a = getNumbers(0, 20);
// console.log(a);

//Завдання 8:

// Напишіть функцію min(a, b), яка приймає 2 числа і повертає меньше з них.
// Потрібно додати перевірку, що функція отримує саме числа, в іншому випадку
// повертати з функції рядок - 'Not a number!'.

// Код
// function min(a, b) {
//   if (typeof a !== "number" || typeof b !== "number") {
//     return "Not a number!";
//   }
//   if (a < b) {
//     return a;
//   } else {
//     return b;
//   }
//     return a < b ? a : b;
//     return Math.min(a, b);
// }
// console.log(min(10,20));

//Завдання 9:

// Напишіть функцію isAdult(age), яка  приймає число - вік користувача і повертає true,
// якщо параметр age більше чи дорівнює 18.
// В іншому випадку вона запитує підтвердження через confirm
// і повертає його результат (true/false).

// Код
// function isAdult(age) {
// if (age >= 18) {
//   return true;
// } else {
//   return confirm("Підтвердіть вік:");
// }
//   return age >= 18 ? true : confirm("Підтвердіть вік:");
//   return age >= 18 || confirm("Підтвердіть вік:");
// }
// const a = isAdult(1);
// console.log(a);

//Завдання 10:

// Напишіть функцію fizzBuzz(num), яка приймає число і перевіряє кожне число від 1 до num:
// Якщо число ділитися  без остачі на 3 - виводить в консоль 'fizz',
// якщо ділиться  без остачі на 5 - виводить в консоль 'buzz',
// якщо ділиться  без остачі і на 3, і на 5 - виводить в консоль 'fizzbuzz'.

// Код
// function fizzBuzz(num) {
//   for (let i = 0; i <= num; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//       console.log("fizzbuzz", i);
//     } else if (i % 3 === 0) {
//       console.log("fizz", i);
//     } else if (i % 5 === 0) {
//       console.log("buzz", i);
//     }
//   }
// }

// fizzBuzz(15);

// 1. Напишіть функцію, яка перевертатиме рядок у зворотньому порядку
// Код
// function reverse(message) {
//   //   let reverseMessage = "";
//   //   for (let i = message.length - 1; i >= 0; i--) {
//   //     reverseMessage += message[i];
//   //   }
//   //     return reverseMessage;
//   return message.split("").reverse().join("");
// }
// console.log(reverse("Hello World!"));

// 2. Напишіть цикл, який пропонує ввести
// число більше 100 через prompt.
// Якщо користувач ввів інше число - попросити
// ввести ще раз.
// Цикл повинен питати число, доки користувач не
// введе число більше 100, чи не натисне кнопку
// Cancel в prompt
// Код

// let number;

// do {
//   number = prompt("Введіть число більше 100:");
// } while (Number(number) <= 100 && number);

// 3. Напишіть функцію, яка приймає адресу сайта url та перевіряє чи закінчується значення
// параметра символом /. Якщо ні, додайте до кінця
// значення url цей символ і поверніть оновлене значення з функції, але тільки в тому випадку,
// якщо в url є підрядок "my-site".
// В іншому випадку поверніть з функції адресу в незмінному вигляді

// const url = "https://my-site.com/about";
// Код

// const url = "https://my-site.com/about";
// function checkURL(url) {
//   if (!url.endsWith("/") && url.includes("my-site")) {
//     return url + "/";
//   } else {
//     return url;
//   }
// }
// console.log(checkURL(url));
