/*Avete appena fatto il bucato, ma sospettate che la lavatrice abbia "mangiato" qualche calzino.
Avete una lista disordinata di colori (un array di stringhe) che rappresenta tutti i calzini trovati dentro il cestello.

Il vostro compito è scrivere un algoritmo che analizzi la lista e vi dica se ci sono calzini spaiati. */

//fare lista array
let cestello = ["rosso", "blu", "verde", "rosso", "giallo", "blu", "viola"];

//creare un oggetto per contare ogni colore
let conteggio_calzini = {};

for (let i = 0; i < cestello.length; i++) {
    //prendere il colore del calzino
    let colore = cestello[i];
    //se c'è già il colore nell'oggetto, incrementare il conteggio, altrimenti inizializzare a 1
    if (conteggio_calzini[colore]) {
        conteggio_calzini[colore]++;
    } else {
        conteggio_calzini[colore] = 1;
    }
}

let calzini_spaiati = false;

for (let colore in conteggio_calzini) {
    //se il conteggio è dispari, c'è un calzino spaiato
    //e il resto della divisione per 2 è diverso (!==) da zero, il calzino è spaiato
    if (conteggio_calzini[colore] % 2 !== 0) {
        console.log("spaiato", colore);

        calzini_spaiati = true;
    }
}
if (calzini_spaiati === false) {
    console.log("i calzini sono accoppiati");
}