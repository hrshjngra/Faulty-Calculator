//FAULTY CALCULATOR 
//ONLY  10 % OF THE TIME FIVE WRONG RESULT
//TAKE 2 NUMBER FROM USER 
// + --> -
// * --> +
// - --> /
// / --> **
let a=prompt("First Number");
let op=prompt("Enter Operator");
let b=prompt("Enter Second Number");

let rs=Math.random()<0.1;
if(rs){
  if(op=='+'){
    op='-';
  }
  else if(op=='*'){
    op='+';
  }
  else if(op=='-'){
    op='/';
  }
  else if(op=='/'){
    op='**';
  }
}
let res=eval(a+op+b);
console.log("Result",res);
