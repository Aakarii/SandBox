// Le visiteur entre un mdp
// Si le mdp tapé contient 12 caractères  
    // alors
        // j'affiche une pop-up "mdp valide"
    // sinon 
        // affiche une pop-up "mdp invalide"


let mdp = prompt("Entrez votre mot de passe :")

if (mdp.length >= 12) {
    alert("Mot de passe valide")
}
else {
    alert("Mot de passe invalide")
    }


    