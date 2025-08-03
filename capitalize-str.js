const text = "lorem ipsum is not simply random text.";
let words = text.split(" ");
let result = "";

for (const letter of words) {
  let word = letter.charAt(0).toUpperCase() + letter.slice(1) + " ";
  result += word;
}

console.log(result);
