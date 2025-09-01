const numbers = [2, 4, 6, 8, 10];

// Klassisk for-loop
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
console.log("Summan med for-loop:", sum); // 30

// for...of-loop
let sum2 = 0;
for (const num of numbers) {
  sum2 += num;
}
console.log("Summan med for...of:", sum2); // 30