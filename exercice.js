// exercice 1

// 5 + 2
// 5 + “2” erreur car "2"=chaine de caractère
// 5 * 2
// 5 * “2” erreur car "2"=chaine de caractère


// exercice 2 

let i = 0
i = i+1
i = i+1
i = i+1
console.log(i)

// exercice 3 

let prenom = "Lilia"
let nom = "Mekki"
let NomComplet = prenom + " " + nom
console.log(NomComplet)

// exercice 4

let prenom1 = "Lilia"
console.log("Bonjour " + prenom1 + ", comment vas tu aujourd hui ?");
console.log(`Bonjour ${prenom}, comment vas tu aujourd hui ?`);

// exercice 5

let phrase1 = "Le ciel est bleu"
phrase1.length

// exercice 6 

let mot = "hélicopter"
console.log(mot[0])

// exercice 7 

let couleur = ["rouge", "jaune", "bleu","vert","orange","rose"]
console.log("Dans le tableau il y a " + couleur.length + " couleurs")
console.log("La couleur a la position est : " + couleur[2])

let couleur1 = "rouge jaune bleu vert orange rose".split(" ");
console.log("Dans le tableau il y a " + couleur1.length + " couleurs")
console.log("La couleur a la position est : " + couleur1[2])

// exemple 

 // let leprenom = "Vincent"
// let texte = `Bonjour ${leprenom}, je te propose un petit exercice de js, blabla est tu d'accord ${leprenom} de travailler avec moi` 

console.log(texte)
alert(texte)