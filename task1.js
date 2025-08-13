function sum(num1, num2) {
  const result = num1 + num2;
  return result;
}
function multiply(num1, num2) {
  const result = num1 * num2;
  return result;
}

const sumResult = sum(2, 3);
const multiplyResult = multiply(2, 3);
const result = sumResult + multiplyResult;
console.log(result);
