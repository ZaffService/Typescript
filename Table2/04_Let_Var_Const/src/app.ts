// Exemple pratique avec var

console.warn("Exemple pratique avec var");

function exempleVar() {
    var x : number = 10

    if (true) {
        var x : number = 20
        console.log(`Dans le bloc var:${x}`); 
    }

    console.log(`à l'exterieur du bloc if var:${x}`); //la valeur a été modifiée globalement dans la fonction
}

// console.log(`à l'exterieur de la fonction var: ${x}`); car il ne le verra pas(portée fonction)

exempleVar();


// Exemple pratique avec let

console.warn("Exemple pratique avec let");


function exempleLet() {
    let number : number = 11

    if (true) {
        let number : number = 25

        console.log(`à l'interieur du bloc if ${number}`);
    }

    console.log(`à l'exterieur du bloc if ${number}`);
}

exempleLet()


// Exemple pratique avec const

console.warn("Exemple pratique avec const");


function exempleConst(){

    const nom : string = "Moustapha"

    // nom  = "Demba"  on ne peut pas faire une assigantion car c'est une constante

    if (true) {
        const nom : string = "Demba"

        // const nom : string = "Moussa" impossible de declarer des variable de meme portée de bloc
        console.log(`interieur du bloc if ${nom}`);
    }

    console.log(`exterieur du bloc if et interne au bloc de fonction ${nom}`);

}

exempleConst()

