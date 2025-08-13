const person = {
  person1: { name: "karim", gender: "male", age: 22 },
  person2: { name: "rahim", gender: "male", age: 18 },
};

function validProposal(input) {
  const ageDiff = person.person1.age - person.person2.age;
  const absAgeDiff = Math.abs(ageDiff);
  if (typeof input !== "object") {
    return "Invalid";
  } else if (
    person.person1.gender !== person.person2.gender &&
    absAgeDiff < 7
  ) {
    return true;
  } else {
    return false;
  }
}
const output = validProposal(person);
console.log(output);
