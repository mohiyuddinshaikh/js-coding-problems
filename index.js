// solution here

function toCapitalSnake(str) {
  if (typeof str !== "string") {
    return "";
  }
  const arr = [""];
  for (let i = 0; i < str.length; i++) {
    const letter = str[i];
    const code = letter.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      // this is uppercase
      arr.push(letter);
    } else {
      arr[arr.length - 1] = arr[arr.length - 1] + letter;
    }
  }
  return arr
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1, word.length))
    .join("_");
}

const str = "thisIsATest";

const finalString = toCapitalSnake(str);
console.log("finalString", finalString);
