function caesarCipher(str, shift) {
  let result = "";
  shift = shift % 26; // Ensure shift is within 0-25 range

  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    if (char >= 'A' && char <= 'Z') {
      let charCode = char.charCodeAt(0);
      let shiftedCharCode = ((charCode - 'A'.charCodeAt(0) + shift + 26) % 26) + 'A'.charCodeAt(0);
      result += String.fromCharCode(shiftedCharCode);
    } else if (char >= 'a' && char <= 'z') {
      let charCode = char.charCodeAt(0);
      let shiftedCharCode = ((charCode - 'a'.charCodeAt(0) + shift + 26) % 26) + 'a'.charCodeAt(0);
      result += String.fromCharCode(shiftedCharCode);
    } else {
      result += char; // Append non-alphabetic characters as is
    }
  }
  return result;
}

module.exports = caesarCipher;