const teachers = [
  'Nathan',
  'Ed',
  'Fabio',
  'Phil',
  'Carlo',
  'Lewis',
  'Luca'
]; // NON MODIFICARE QUESTA VARIABILE

// 1. Inverti l'ordine degli insegnanti nell'array teachers
// e salva il risultato nella variabile reversedTeachers
const reversedTeachers = teachers.reverse();
console.log(reversedTeachers);

// Provo a farlo anche con un ciclo for 
const teachersInverse = [];  /* Crea una nuova variabile chiamata teachersInverse e assegnale un array vuoto. */

 // Parte dall'ultimo indice usando length-1 (perché gli array iniziano da 0), continua finché i >= 0 e decrementa i per scorrere l'array al contrario
for (let i = teachers.length - 1; i >= 0; i--) {
  teachersInverse.push(teachers[i]);  /* “Prendi l’elemento i dell’array Teachers e mettilo in fondo(.push) all’array teacherInverse.” */
}

console.log(teachersInverse);


// 2. Crea un nuovo array chiamato 'longNames' che contenga solo gli insegnanti
// con un nome di lunghezza maggiore o uguale a 5 caratteri
const longNames = []; /* Crea una nuova variabile chiamata longNames e assegnale un array vuoto. */

// Il ciclo scorre tutti gli insegnanti partendo da i=0 fino a i < teachers.length, così da visitare ogni nome dell'array in ordine
for (let i = 0; i < teachers.length; i++) {

  // Controllo se il nome corrente ha una lunghezza maggiore o uguale a 5
  if (teachers[i].length >= 5) {

    // Se la condizione è vera, aggiungo il nome nell'array longNames
    longNames.push(teachers[i]);
  }
}

// Alla fine del ciclo, longNames contiene solo i nomi lunghi
console.log(longNames);

// 3. Rimuovi 'Ed' dall'array teachers

// Se "Ed" è presente indexOf restituisce il suo indice, altrimenti -1 indica che non è stato trovato.
const edIndex = teachers.indexOf("Ed"); 
if (edIndex !== -1) { // Se "Ed" è presente indexOf restituisce il suo indice, altrimenti restituisce -1 per indicare che non è stato trovato.

  teachers.splice(edIndex, 1); // Se l'indice trovato non è -1 (cioè "Ed" esiste), rimuove l'elemento dall'array con splice.
}

// 4. Verifica se 'Fabio' è presente nell'array teachers
// e salva il risultato nella variabile isFabioPresent

let isFabioPresent = false; // Partiamo assumendo che Fabio NON sia presente

for (let i = 0; i < teachers.length; i++) { // Scorre tutto l'array
  if (teachers[i] === "Fabio") { // Se trova "Fabio" in una posizione
    isFabioPresent = true; // allora Fabio è presente
    break; // interrompe il ciclo perché non serve continuare
  }
}

console.log("Fabio è presente:", isFabioPresent); // Stampa true se Fabio c’è, altrimenti false

// 5. Unisci tutti gli insegnanti nell'array teachers in una stringa  separata da virgole e salvala nella variabile teachersString

let teachersString = ""; // Partiamo con una stringa vuota

for (let i = 0; i < teachers.length; i++) { // Scorriamo ogni insegnante
  teachersString += teachers[i]; // Aggiungiamo l'insegnante alla stringa

  if (i < teachers.length - 1) { 
    teachersString += ", "; // Aggiungiamo la virgola SOLO se non è l’ultimo
  }
}

console.log(teachersString); 