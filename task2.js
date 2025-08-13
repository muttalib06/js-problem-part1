function sumOfArray(arr) {
  let sum = 0;
  if (Array.isArray(arr) === true) {
    for (const num of arr) {
      if (typeof num === "number") {
        sum = sum + num;
      } else {
        return "Invalid";
      }
    }
  } else {
    return "Invalid";
  }
  return sum;
}

const output = sumOfArray([3, 5, "eksho", 3]);
console.log(output);
