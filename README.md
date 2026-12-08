# 🧮 Faulty Calculator

A fun JavaScript project that behaves like a normal calculator but intentionally produces incorrect results **10% of the time!** 😈

## 📌 About the Project

This is a simple JavaScript-based Faulty Calculator that takes two numbers and an operator from the user.

It performs normal mathematical operations 90% of the time and changes the operator to produce an unexpected result 10% of the time.

## &#x20;Features

- Takes two numbers as input from the user.
- Supports four mathematical operators:
  - `+` Addition
  - `-` Subtraction
  - `*` Multiplication
  - `/` Division
- Has a 10% probability of producing a faulty result.
- Uses JavaScript's `Math.random()` function.
- Uses conditional statements to change operators dynamically.

## &#x20;Faulty Operations

When the calculator enters faulty mode, operators are replaced as follows:

| Original Operator | Faulty Operator |
| :---------------: | :-------------: |
|        `+`        |       `-`       |
|        `*`        |       `+`       |
|        `-`        |       `/`       |
|        `/`        |       `**`      |

## 💻 Technologies Used

- JavaScript
- JavaScript `prompt()`
- `Math.random()`
- Conditional Statements (`if-else`)
- `eval()`

## 🚀 How to Run

1. Clone this repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/faulty-calculator.git
   ```

2. Open the project folder.

3. Run the JavaScript code in a browser environment.

4. Enter two numbers and an operator when prompted.

5. Check the result in the browser console.

## 🧠 Learning Outcomes

Through this project, I practiced:

- JavaScript variables and data types.
- Taking user input using `prompt()`.
- Using conditional statements.
- Generating random numbers.
- Working with mathematical operators.
- Understanding basic JavaScript logic.

## 📸 Example

**Normal Mode (90% probability)**

```text
First Number: 10
Enter Operator: +
Second Number: 5

Result: 15
```

**Faulty Mode (10% probability)**

```text
First Number: 10
Enter Operator: +
Second Number: 5

Result: 5
```

## 👨‍💻 Author

Created as a beginner JavaScript project to practice programming fundamentals.

---

⭐ If you like this project, consider giving this repository a star!

**Made with ❤️ using JavaScript**
