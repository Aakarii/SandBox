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

// autre manière avec forEach :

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

// Exercice 5 : Hello world

// Role : dire salut à quelqu'un en console 
// Parametres : prénom et nom, le prénom et le nom de la personne à saluer
// retour : aucun 

function bonjour (prenom,nom) {
	return `Bonjour ${prenom} ${nom}`
} 

function afficheDansBody(texte){
    document.querySelector("body").innerHTML += texte
}

/* afficheDansBody(bonjour("Lilia", "Mekki")) */


// Exercice 6 : Moyenne

// Role : calcule la moyenne et l'affiche dans la console
// Parametres : tableau de notes
// retour : la moyenne des notes 

function calculeMoyenne (notes){
    let somme = 0
    for (let i = 0; i< notes.length; i++) {
        somme = somme + notes[i]
    }
    return somme / notes.length
}

// Exercice 7 : Le plus Petit

// Role : renvoie la plus petite note
// Parametres : notes (tableau de nombres)
// retour : la note minimale (nombre)

function noteMinimale (notes) {
    let min = notes[0]
    notes.forEach(note => {
        if (note < min) {
            min = note
        }
    })
    return min
}


// Exercice 8 : Des pommes, des poires et des scoubidous

let panier = ["pomme", "pomme", "cerise", "poire", "pomme", "cerise", "pomme", "abricot", "cerise", "poire", "abricot", "pomme", "abricot", "pomme"]

// Role : compte et renvoie le nombre de pommes dans le panier
// Parametres : panier (tableau de chaînes de caractères)
// retour : le nombre de pommes (nombre)

function NbDePomme(panier) {
    let cmpt = 0
    panier.forEach(element => {
        if (element === "pomme") {
            cmpt++
        }
    })
    return cmpt
}

// Role : compte chaque type de fruit et affiche le détail dans la console.
// Parametres : panier (tableau de chaînes de caractères)
// retour : aucun (affiche un message avec console.log)

function NbDeFruit(panier) {
    let pommes = 0
    let cerises = 0
    let poires = 0
    let abricots = 0

    panier.forEach(element => {
        if (element === "pomme") {
            pommes++
        } else if (element === "cerise") {
            cerises++
        } else if (element === "poire") {
            poires++
        } else if (element === "abricot") {
            abricots++
        }
    })

    console.log(`Dans le panier il y a : ${pommes} pommes , ${poires} poires, ${cerises} cerises, et ${abricots} abricots`)
}


// Exercice 9: Le code César 

// Role : Chiffre un mot en décalant chaque lettre d'un rang dans l'alphabet (sauf la dernière).
// Parametres : mot (chaîne de caractères en majuscules)
// retour : le mot chiffré (chaîne de caractères)

let mot = "LATOILE"
function motChiffrer(mot) {
    let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let resultat = ""

    for (let i = 0; i < mot.length - 1 ; i++) {
        let lettre = mot[i]
        let position = alphabet.indexOf(lettre)

        if (lettre === "Z") {
            resultat += "A"
        } else {
            resultat += alphabet[position + 1]
        }
    }

    return resultat
}


// Exercice BONUS : Transcription de l’ADN

// Role : Convertit une séquence d'ADN en séquence d'ARN.
// Parametres : ADN (chaîne de caractères)
// retour : la séquence d'ARN correspondante (chaîne de caractères)

let ADN = "ACTCTAGCTGCAGTCGTGAATGCAGTCGTACGACACGTGCTCAGTAGTCACATGCA"

function ADNtoARN(ADN){
    let ARN = ""

    for (let i = 0; i < ADN.length ; i++) {
        let lettre = ADN[i]

        if (lettre === "A") {
            ARN += "T"
        }
        else if (lettre === "C") {
            ARN += "G"
        }
        else if (lettre === "G") {
            ARN += "C"
        }
        else if (lettre === "T") {
            ARN += "U"
        }
    }
    return ARN
}
