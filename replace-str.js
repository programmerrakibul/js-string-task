const txt = "You should be able to check whether x or X exists.";
let replaceTxt = "";

if (txt.includes("x") || txt.includes("X")) {
  replaceTxt = txt.replace("x", "y").replace("X", "Y");
  console.log(replaceTxt);
} else {
  console.log("Not found!");
}
