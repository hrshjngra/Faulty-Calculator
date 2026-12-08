//FAULTY CALCULATOR
//ONLY  10 % OF THE TIME FIVE WRONG RESULT
//TAKE 2 NUMBER FROM USER
// + --> -
// * --> +
// - --> /
// / --> **
let a = prompt("First Number");
let op = prompt("Enter Operator");
let b = prompt("Enter Second Number");
let obj = {
  "+": "-",
  "*": "+",
  "-": "/",
  "/": "**",
};
let rs = Math.random() < 0.1;
if (rs) {
  for (const key in obj) {
    const element = obj[key];
    if (key == op) {
      op = element;
      break;
    }
  }
}
let res = eval(a + op + b);
alert(`Your Final Answer is ${res}`);
