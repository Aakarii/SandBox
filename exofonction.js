// Exercice 1: Compter

// Ecrire en console tous les nombres de 1 a 1000

for (let i=1; i<=1000; i++){
    console.log(i)
}

// Ecrire en console tous les nombres pairs de 0 a 1000

for (let i = 0; i <= 1000; i += 2) {
    console.log(i)
}

// Exercice 2 : Les multiplications

let n = 5
// let n = 2

for (let i = 1; i <= 10; i++) {
  console.log(`${n} x ${i} = ${n * i}`);
}

// Exercice 3 : Moyenne

let notes = [12, 7, 15, 6, 19, 20, 3, 10]
let total = 0


for (let i = 0; i <= notes.length-1; i++) {
    total = total + notes[i]
}

let moyenne = total / notes.length
console.log(moyenne)

// autre manière de l'écrire 

let somme = 0
let note = [12, 7, 15, 6, 19, 20, 3, 10]
notes.forEach(note=> {
    somme = somme + note
})

// Exercice 4 : Sapin de Noël

let sapin = ["   *", "  ***", " ***** ", "*******"]

for (let i=0; i < sapin.length; i++){
    console.log(sapin[i])
}
