const names = ["anna", "erik", "sara"];

// Gör om till versaler med map
const upperNames = names.map(name => name.toUpperCase());

// Utskrift
console.log("Original:", names);     // ["anna", "erik", "sara"]
console.log("Ny array:", upperNames);