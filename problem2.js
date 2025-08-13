function validContact(input) {
  if (typeof input === "string") {
    if (input.startsWith("01") && input.length === 11) {
      return true;
    } else {
      return false;
    }
  } else {
    return "Invalid";
  }
}

const contactNumber = validContact("02319834567");
console.log(contactNumber);
