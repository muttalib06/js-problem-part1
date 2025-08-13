function countVowels(str) {
  let sumOfVowels = 0;
  if (typeof str === "string") {
    const lowerCase = str.toLowerCase(str);
    for (const alphabet of lowerCase) {
      if (
        alphabet === "a" ||
        alphabet === "e" ||
        alphabet === "i" ||
        alphabet === "o" ||
        alphabet === "u"
      ) {
        sumOfVowels++;
      }
    }
  } else {
    return "Invalid";
  }
  return sumOfVowels;
}
const output = countVowels("105");
console.log(output);
