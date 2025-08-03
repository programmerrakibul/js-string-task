const text = "The quick brown fox jumps over the lazy dog. It barked.";
// const text = "Hello World!";
const a = text.toLowerCase().includes("a");
const e = text.toLowerCase().includes("e");
const i = text.toLowerCase().includes("i");
const o = text.toLowerCase().includes("o");
const u = text.toLowerCase().includes("u");

if (a && e && i && o && u) {
  console.log("Found all the vowels!");
} else {
  console.log("Not found all the vowels.");
}
