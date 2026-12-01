// afficher les nombres de 1 à 1000

for (let i=1; i<=1000; i++){
    console.log(i)
}

// afficher "chat" 10 fois

for (let i = 0; i < 10; i++) {  // console.log("chat ".repeat(10))
    console.log("chat")
}

// afficher les nombre de 0 à 1000 paires

for (let i = 0; i <= 1000; i += 2) {
    console.log(i)
}

// Boucler sur tout les chiffres de 0 à 1000
// n'affiche en console que si le chiffre est pair

for (let i = 0; i <= 1000; i++) {
    if(i % 2 === 0)
        console.log(i)
}

// Poulet
// Afficher en console les lettres du mot poulet une par une

let mot = "Poulet"
for (const lettre of mot) {
    console.log(lettre)
}

let mot1 = "Poulet"
for (let i = 0; i <= mot1.length-1; i++) {
        console.log(mot1[i])
}

// adresse email : je teste si le mail contient bien un arobase

let mail = "nicolerobot@gmail.com"
for (let i = 0; i < mail.length-1; i++) {
    if(mail[i] === "@")
        console.log("il y a un arobase")
}

// on peut aussi parcourir des tableaux en prenant des éléments un par un 

let mood = ["😊","😐","☹️"]
for (let i = 0; i <= mood.length-1; i++) {
    console.log(mood[i])
}

// une boucle spéciale TABLEAUX : 

mood.forEach(Element=>{
    console.log(Element)
    if(Element === "😊"){
        console.log("Réveille toi!")
    }
})

//array.forEach(Element=>{
    //le code a executer
//})