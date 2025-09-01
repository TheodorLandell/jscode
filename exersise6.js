const numbers = [5, 12, 8, 130, 44];

// Filtrera alla tal > 10
const filtered = numbers.filter(num => num > 10);

console.log("Original:", numbers);   // [5, 12, 8, 130, 44]
console.log("Filtrerad:", filtered); // [12, 130, 44]