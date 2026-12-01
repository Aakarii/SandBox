// Role : additionner deux nombre
// Parametres : n1 n2 deux nombres
// retour : le résultat de l'addition

function addition(n1,n2){
    return n1 + n2
}

function soustraction(n1,n2,n3){
    return n1 - n2 - n3
}

// imaginer une fonction qui fait la somme d'un tableau de nombre

// Role : somme des nombres d'un tableau
// Parametres : tableau
// retour : la somme



// Role : somme des nombres d'un tableau
// Parametres : tableau
// retour : la somme

let tab = [12,24,78,54]

function somme(tab) {
    let total = 0

    for (let i = 0; i < tab.length; i++) {
    total = total + tab[i]
}

    return total;
}

console.log(somme(tab));

// Autre

function somme(tableau) {
    // je stocke la somme dans une variable
    let somme = 0
    // je parcours mon tableau de nombre
    tableau.forEach(element => {
        somme = somme + tableau
    })
        return somme
}



// Role : affiche dans le document html
// Parametres : le texte à afficher
// retour : rien

function afficheDansBody(texte){
    document.querySelector("body").innerHTML += texte
}