// exercice 0 

const texte = "radar";
texte[0] === texte[texte.length - 1];

// exercice 1

10 === 10 // true

// exercice 2

"Hello" !== "hello" // true

// exercice 3

8 > 12 // false

// exercice 4

let nombre = 8
nombre = 13

if (nombre % 2 === 0) {
    console.log("Le nombre est pair")
}
else {
    console.log("Le nombre est impair")
}


// exercice 5

let meteo = "pluie"

if (meteo === "neige") {
    console.log("Mets des bottes")
} else if (meteo === "pluie") {
    console.log("N'oublie pas ton parapluie")
} else if (meteo === "soleil") {
    console.log("Prends une casquette")
}

// exercice 6

let age = Number(prompt("Entrez votre âge :"))

if (age < 12) {
    console.log("Enfant")
} else if (age >= 12 && age <= 18) {
    console.log("Adolescent")
} else if (age > 18) {
    console.log("Adulte")
}