function willSuccess(marks) {
  let passMark = 0;
  let failMark = 0;
  if (Array.isArray(marks) === true) {
    for (const mark of marks) {
      if (mark >= 50) {
        passMark++;
      } else {
        failMark++;
      }
    }
  } else {
    return "Invalid";
  }

  if (passMark > failMark) {
    return true;
  } else {
    return false;
  }
}

const input = [48, 48, 50, 50, 100];
const output = willSuccess(input);
console.log(output);
