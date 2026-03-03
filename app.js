const fs = require("fs");
const readlineSync = require("readline-sync");

// Fråga användaren om filnamn
let fileName = readlineSync.question("Vad vill du att filen ska heta? (inkl. .txt): ");

// Fråga vad som ska skrivas i filen
let content = readlineSync.question("Vad vill du skriva i filen? ");

// Skriva till fil
fs.writeFileSync(fileName, content);
console.log("Filen har sparats!");

// Läsa från fil
let readContent = fs.readFileSync(fileName, "utf8");
console.log("Innehåll i filen:");
console.log(readContent);