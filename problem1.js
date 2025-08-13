function cashOut(money) {
  if (typeof money !== "number" || money < 0) {
    return "Invalid";
  }
  const charged = money * (1.75 / 100);
  return charged;
}

const output = cashOut("moon");
console.log(output);
